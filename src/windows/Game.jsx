import { useEffect, useRef, useState } from "react"
import { ArrowRight, CheckCheck, Download, Mail, Puzzle, RotateCcw, Truck, X } from "lucide-react"
import FullscreenButton from "#Components/FullscreenButton.jsx"
import useWindowStore from "#store/windows.js"
import Jigsaw from "./meme/Jigsaw.jsx"
import { jobs, renderMeme } from "./meme/jobs.js"
import studio from "./meme/studio.webp"
import "./game.css"

const saveKey = "portfolio.meme-express.v1"

function newJob(index = 0) {
  return { index, placed: [], stage: "brief" }
}

function loadGame() {
  try {
    const { index, placed, stage } = JSON.parse(localStorage.getItem(saveKey))
    const count = jobs[index]?.grid ** 2
    if (Number.isInteger(index) && count && Array.isArray(placed)
      && new Set(placed).size === placed.length
      && placed.every(id => Number.isInteger(id) && id >= 0 && id < count)) {
      const delivered = stage === "delivered" && placed.length === count
      return { index, placed, stage: delivered ? "delivered" : "brief" }
    }
  } catch {
    // Storage is optional, including in private browsing.
  }
  return newJob()
}

function Laptop({ job, delivered, last, picture, onContinue, resume }) {
  const Avatar = job.icon
  const Status = delivered ? CheckCheck : Mail
  const Action = delivered && last ? RotateCcw : ArrowRight
  const label = delivered ? (last ? "Play again" : "Next brief") : (resume ? "Resume" : "Start puzzle")
  return (
    <section className="meme-story">
      <img src={studio} className="meme-studio" alt="Anshuman gets a message on his laptop at sunset" />
      <Status className="meme-mobile-mail" aria-hidden="true" />
      <div className="meme-screen">
        <div className="meme-status">
          <Status />
          {delivered ? (last ? "All 4 delivered!" : "Delivered") : "New message"}
          <span>{delivered ? "Approved" : "Just now"}</span>
        </div>
        <div className="meme-message" role="status">
          <div className="meme-sender">
            <span style={{ backgroundColor: job.color }}><Avatar /></span>
            <strong>{job.client}</strong> {job.studio}
          </div>
          <p>{delivered ? job.reply : job.brief}</p>
        </div>
        <div className="meme-actions">
          {delivered ? (
            <a className="meme-save" href={picture} download={'meme-express-' + job.client + '.png'}>
              <Download /> Save meme
            </a>
          ) : <span><Puzzle /> {job.grid ** 2} pieces</span>}
          <button className="meme-cta" onClick={onContinue}>{label}<Action /></button>
        </div>
      </div>
    </section>
  )
}

function Assignment({ game, setGame }) {
  const { index, stage, placed } = game
  const job = jobs[index]
  const [picture, setPicture] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let disposed = false
    let url
    renderMeme(index).then(src => {
      if (disposed) URL.revokeObjectURL(src)
      else {
        url = src
        setPicture(src)
      }
    }).catch(() => { if (!disposed) setFailed(true) })
    return () => {
      disposed = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [index, attempt])

  useEffect(() => {
    if (stage !== "sending") return
    const timer = setTimeout(() => setGame(g => ({ ...g, stage: "delivered" })), 1550)
    return () => clearTimeout(timer)
  }, [stage, setGame])

  if (failed) return (
    <div className="meme-loading" role="alert">
      Couldn’t load the meme.
      <button className="meme-cta" onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>Retry</button>
    </div>
  )
  if (!picture && stage !== "brief") {
    return <div className="meme-loading" role="status">Preparing the meme…</div>
  }
  if (stage === "brief" || stage === "delivered") {
    const delivered = stage === "delivered"
    return <Laptop job={job} picture={picture} delivered={delivered} last={index === jobs.length - 1}
      resume={placed.length > 0} onContinue={() => setGame(delivered
        ? newJob((index + 1) % jobs.length)
        : { ...game, stage: "puzzle" })} />
  }
  return <Jigsaw job={job} picture={picture} placed={placed} sending={stage === "sending"}
    onPlace={id => setGame({ ...game, placed: [...placed, id] })}
    onSend={() => setGame({ ...game, stage: "sending" })} />
}

export default function Game() {
  const dialog = useRef(null)
  const close = useWindowStore(state => state.closeWindow)
  const [game, setGame] = useState(loadGame)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(saveKey, JSON.stringify(game))
    } catch {
      // The game still works without persistence.
    }
  }, [game])

  return (
    <dialog ref={dialog} aria-label="Meme Express" className="meme-game" onCancel={() => close("game")}>
      <header className="meme-header">
        <h2><Truck /> Meme <em>Express</em></h2>
        <span>Job {game.index + 1} / {jobs.length}</span>
        <FullscreenButton />
        <button onClick={() => close("game")} aria-label="Close game"><X size={20} /></button>
      </header>
      <div className="meme-stage">
        <Assignment key={game.index} game={game} setGame={setGame} />
      </div>
    </dialog>
  )
}
