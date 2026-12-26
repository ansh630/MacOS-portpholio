import { useEffect, useReducer, useRef } from "react"
import { Pause, Play, RotateCcw, Star, Trophy, X } from "lucide-react"
import useWindowStore from "#store/windows.js"
import "./game.css"

const ROUND = 30
const BEST_KEY = "portfolio.bubble-pop.best"
const LANES = [1, 2, 3, 4, 5]

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}

function bubble(id, lane, elapsed = 0, progress = 0) {
  return {
    id, lane, progress,
    gold: id % 6 === 2,
    size: 70 + Math.random() * 28,
    duration: 5.6 - elapsed * .085 + Math.random() * .65,
    height: 10 + Math.random() * 64,
  }
}

function update(state, action) {
  switch (action.type) {
    case "start":
      return { ...state, phase: "playing", score: 0, time: ROUND, bubbles: action.bubbles }
    case "pause":
      return state.phase === "playing" ? { ...state, phase: "paused" } : state
    case "resume":
      return { ...state, phase: "playing" }
    case "tick":
      if (state.phase !== "playing") return state
      if (action.time <= 0) {
        return { ...state, phase: "finished", best: Math.max(state.best, state.score), bubbles: [] }
      }
      return {
        ...state, time: action.time,
        bubbles: action.next ? [...state.bubbles, action.next] : state.bubbles,
      }
    case "pop": {
      if (state.phase !== "playing") return state
      const target = state.bubbles.find(b => !b.popped &&
        (action.id != null ? b.id === action.id : b.lane === action.lane))
      if (!target) return state
      return {
        ...state,
        score: state.score + (target.gold ? 3 : 1),
        bubbles: state.bubbles.map(b => b === target ? { ...b, popped: true } : b),
      }
    }
    case "remove":
      return { ...state, bubbles: state.bubbles.filter(b => b.id !== action.id) }
    default:
      return state
  }
}

function Bubble({ item, dispatch }) {
  const { id, lane, gold, size, duration, progress, popped, height } = item
  const pop = () => dispatch({ type: "pop", id })
  return (
    <div className={"rising" + (popped ? " popped" : "")}
      style={{
        left: (lane * 20 - 10) + "%",
        "--size": size + "%",
        "--height": height + "%",
        animationDuration: duration + "s",
        animationDelay: -progress * duration + "s",
      }}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget || popped) dispatch({ type: "remove", id })
      }}
    >
      {popped ? <span className="burst">+{gold ? 3 : 1}</span> :
        <button className={"orb" + (gold ? " gold" : "")} type="button"
          aria-label={(gold ? "Gold bubble" : "Bubble") + ", lane " + lane}
          onPointerDown={event => { if (event.button === 0) pop() }}
          onClick={event => { if (event.detail === 0) pop() }}>
          {gold && <Star fill="currentColor" />}
        </button>}
    </div>
  )
}

export default function Game() {
  const dialog = useRef(null)
  const clock = useRef(null)
  const close = useWindowStore(state => state.closeWindow)
  const [{ phase, bubbles, score, best, time }, dispatch] = useReducer(update, null, () => ({
    phase: "ready", score: 0, best: readBest(), time: ROUND, bubbles: [],
  }))
  const playing = phase === "playing"
  const paused = phase === "paused"
  const finished = phase === "finished"

  function start() {
    clock.current = { elapsed: 0, next: .45, id: 3, lane: 3 }
    dispatch({ type: "start", bubbles: [
      bubble(0, 2, 0, .66), bubble(1, 4, 0, .46), bubble(2, 3, 0, .25),
    ] })
  }

  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])

  // Popping a focused bubble removes its button, so listen for keys for the
  // lifetime of the modal instead of depending on which element has focus.
  useEffect(() => {
    function handleKey(event) {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      if (playing && LANES.includes(Number(event.key))) {
        dispatch({ type: "pop", lane: Number(event.key) })
      }
      if (event.key.toLowerCase() === "p" && (playing || paused)) {
        dispatch({ type: paused ? "resume" : "pause" })
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [playing, paused])

  useEffect(() => {
    if (!finished) return
    try {
      localStorage.setItem(BEST_KEY, String(Math.max(best, readBest())))
    } catch {
      // The in-memory best still works when browser storage is disabled.
    }
  }, [finished, best])

  useEffect(() => {
    if (!playing) return
    const timer = clock.current
    const startTime = performance.now() - timer.elapsed * 1000
    const interval = setInterval(() => {
      const previous = Math.floor(timer.elapsed)
      timer.elapsed = (performance.now() - startTime) / 1000
      let next
      if (timer.elapsed >= timer.next && timer.elapsed < ROUND - .4) {
        // Move to a different lane on each spawn and speed up throughout the round.
        timer.lane = (timer.lane + Math.floor(Math.random() * 4)) % 5 + 1
        next = bubble(timer.id++, timer.lane, timer.elapsed)
        timer.next = timer.elapsed + .78 - timer.elapsed * .013
      }
      if (next || Math.floor(timer.elapsed) !== previous) {
        dispatch({ type: "tick", time: Math.ceil(ROUND - timer.elapsed), next })
      }
    }, 50)
    const pause = () => dispatch({ type: "pause" })
    const onVisibility = () => { if (document.hidden) pause() }
    window.addEventListener("blur", pause)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      clearInterval(interval)
      window.removeEventListener("blur", pause)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [playing])

  return (
    <dialog ref={dialog} aria-label="Bubble Pop" className="bubble-game" data-phase={phase}
      onCancel={() => close("game")}>
      <div className="game-hud">
        {playing || paused ? <>
          <span className="game-stat"><Star fill="currentColor" /> <span>Score</span> {score}</span>
          <time className={time <= 5 ? "urgent" : ""}>0:{String(time).padStart(2, "0")}</time>
          <button aria-label={paused ? "Resume" : "Pause"} title="Pause or resume (P)"
            onClick={() => dispatch({ type: paused ? "resume" : "pause" })}>
            {paused ? <Play /> : <Pause />}
          </button>
        </> : <span className="game-stat"><Trophy /> Best {best}</span>}
        <button aria-label="Close game" title="Close (Esc)" onClick={() => close("game")}><X /></button>
      </div>
      {(playing || paused) && <>
        <div className="bubble-field" inert={paused} aria-label="Bubble lanes">
          {bubbles.map(item => <Bubble key={item.id} item={item} dispatch={dispatch} />)}
        </div>
        <div className="lane-keys" aria-hidden="true">{LANES.map(n => <kbd key={n}>{n}</kbd>)}</div>
      </>}
      {!playing && <div className="game-intro">
        <div className="bubble-art" aria-hidden="true">
          <span className="orb" /><span className="orb gold"><Star fill="currentColor" /></span><span className="orb" />
        </div>
        <h2>{paused ? "Paused" : finished ? "Time’s up!" : <>Bubble <em>Pop!</em></>}</h2>
        {finished || paused ?
          <p role="status">You scored <strong>{score}</strong> {score === 1 ? "point" : "points"}.</p> :
          <p>Pop bubbles for 30 seconds.<br />Gold bubbles score <strong>3 points</strong>.</p>}
        <button className="game-start" autoFocus onClick={paused ? () => dispatch({ type: "resume" }) : start}>
          {finished ? <RotateCcw /> : <Play fill="currentColor" />}
          {paused ? "Resume game" : finished ? "Play again" : "Start game"}
        </button>
        <small>Tap bubbles to pop them<span> or use keys 1–5</span></small>
      </div>}
    </dialog>
  )
}
