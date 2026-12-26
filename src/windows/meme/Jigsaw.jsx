import { useRef, useState } from "react"
import { Check, Eye, Lightbulb, Send, Truck } from "lucide-react"
import { makePieces, shuffle, SIZE } from "./pieces.js"

function Tile({ piece }) {
  return (
    <svg viewBox={piece.viewBox} aria-hidden="true">
      <use href="#meme-picture" clipPath={'url(#cut-' + piece.id + ')'} />
      <path d={piece.path} fill="none" stroke="#211c35" strokeWidth="4" />
    </svg>
  )
}

function Delivery({ client, sending, onSend }) {
  return (
    <div className="meme-delivery" role="status">
      <span><Check size="65%" strokeWidth={4} /></span>
      <strong>{sending ? "On its way!" : "Meme ready!"}</strong>
      {sending ? (
        <div className="meme-route"><Truck /></div>
      ) : (
        <button className="meme-cta" onClick={onSend}>Send to {client} <Send /></button>
      )}
    </div>
  )
}

export default function Jigsaw({ job, picture, placed, onPlace, sending, onSend }) {
  const n = job.grid
  const [pieces] = useState(() => makePieces(n))
  const [tray] = useState(() => shuffle(pieces))
  const [selected, setSelected] = useState(null)
  const [hint, setHint] = useState(false)
  const [preview, setPreview] = useState(false)
  const [miss, setMiss] = useState(null)
  const [drag, setDrag] = useState(null)
  const board = useRef(null)
  const pointer = useRef(null)
  const solved = placed.length === pieces.length
  const done = id => placed.includes(id)

  function select(id) {
    setMiss(null)
    setHint(false)
    setSelected(id)
  }

  function selectWithKeyboard(id) {
    select(id)
    requestAnimationFrame(() => board.current?.querySelector("button:enabled")?.focus())
  }

  function place(id, slot) {
    if (id == null || slot == null || done(id)) return
    if (id !== slot) {
      setMiss(slot)
      return
    }
    select(null)
    onPlace(id)
    setPreview(false)
  }

  function begin(event, id) {
    if (!event.isPrimary || event.button !== 0 || pointer.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointer.current = { id, x: event.clientX, y: event.clientY, pointerId: event.pointerId }
    if (id !== selected) select(id)
    setMiss(null)
  }

  function move(event) {
    const start = pointer.current
    if (start?.pointerId !== event.pointerId) return
    const { clientX: x, clientY: y } = event
    if (!start.moving && Math.hypot(x - start.x, y - start.y) < 5) return
    start.moving = true
    const box = board.current.getBoundingClientRect()
    const col = Math.floor((x - box.left) * n / box.width)
    const row = Math.floor((y - box.top) * n / box.height)
    start.slot = col >= 0 && col < n && row >= 0 && row < n ? row * n + col : null
    setDrag({ x, y, slot: start.slot, id: start.id, width: (box.width / n) * 1.44 })
  }

  function end(event) {
    const start = pointer.current
    if (start?.pointerId !== event.pointerId) return
    if (event.type === "pointerup" && start.moving) {
      move(event)
      place(start.id, start.slot)
    }
    pointer.current = null
    setDrag(null)
  }

  function showHint() {
    select(selected ?? tray.find(piece => !done(piece.id)).id)
    setHint(true)
  }

  const instruction = miss !== null ? "No fit! Try another spot."
    : hint ? "Place the selected piece in the yellow spot, " + pieces[selected].position + "."
    : selected !== null ? "Tap its spot or drag the piece onto the board."
    : "Drag a piece onto the board, or tap a piece and then its spot."

  return (
    <section className="meme-puzzle" style={{ "--columns": n }}>
      <div className="meme-tools">
        <strong>{job.studio}</strong>
        <span aria-live="polite">{placed.length} / {pieces.length} pieces</span>
        {!solved && <>
          <button aria-pressed={preview} onClick={() => setPreview(!preview)}><Eye /> Preview</button>
          <button onClick={showHint}><Lightbulb /> Hint</button>
        </>}
      </div>

      <div className="meme-board" ref={board}>
        <svg viewBox={'0 0 ' + SIZE + ' ' + SIZE} role="img"
          aria-label={solved || preview ? job.alt + '. ' + job.lines.join('. ') : "Jigsaw board"}>
          <defs>
            <image id="meme-picture" href={picture} width={SIZE} height={SIZE} />
            {pieces.map(piece => (
              <clipPath key={piece.id} id={'cut-' + piece.id}><path d={piece.path} /></clipPath>
            ))}
          </defs>
          <use href="#meme-picture" opacity={solved || preview ? 1 : 0.14} />
          {!solved && pieces.map(({ id, path }) => done(id) ? (
            <g key={id}>
              <use href="#meme-picture" clipPath={'url(#cut-' + id + ')'} />
              <path className="meme-fit" d={path} />
            </g>
          ) : (
            <path key={id} d={path} strokeWidth="3" stroke="#362d57" strokeDasharray="9 6"
              fill={miss === id ? "#ff735baa" : drag?.slot === id ? "#55e5d198"
                : hint && id === selected ? "#ffcf38db" : "transparent"} />
          ))}
        </svg>
        {!solved && <div className="meme-targets">
          {pieces.map(({ id, position }) => (
            <button key={id} data-slot={id} aria-label={"Place in " + position}
              disabled={done(id) || selected === null} onClick={() => place(selected, id)} />
          ))}
        </div>}
      </div>

      {solved ? <Delivery client={job.client} sending={sending} onSend={onSend} /> : (
        <div className="meme-tray">
          {tray.map((piece, i) => (
            <button key={piece.id} disabled={done(piece.id)} data-piece={piece.id}
              aria-label={'Piece ' + (i + 1)} aria-pressed={piece.id === selected}
              onPointerDown={event => begin(event, piece.id)}
              onPointerMove={move} onPointerUp={end} onLostPointerCapture={end}
              onClick={event => { if (event.detail === 0) selectWithKeyboard(piece.id) }}>
              {done(piece.id) ? <Check /> : <Tile piece={piece} />}
            </button>
          ))}
        </div>
      )}
      <p className="meme-instruction" data-miss={miss !== null} role="status">
        {solved ? job.lines.join(" • ") : instruction}
      </p>
      {drag && <div className="meme-drag" style={{ top: drag.y, left: drag.x, width: drag.width }}>
        <Tile piece={pieces[drag.id]} />
      </div>}
    </section>
  )
}
