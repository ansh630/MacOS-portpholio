import { useEffect, useState } from "react"
import { Maximize, Minimize } from "lucide-react"

export default function FullscreenButton() {
  const [active, setActive] = useState(() => Boolean(document.fullscreenElement))
  const [error, setError] = useState(false)

  useEffect(() => {
    function update() {
      setActive(Boolean(document.fullscreenElement))
      setError(false)
    }
    document.addEventListener("fullscreenchange", update)
    return () => document.removeEventListener("fullscreenchange", update)
  }, [])

  if (!document.fullscreenEnabled) return null
  const Icon = active ? Minimize : Maximize
  const label = active ? "Exit fullscreen" : "Enter fullscreen"
  async function toggle() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      setError(true)
    }
  }

  return (
    <button type="button" className="cursor-pointer p-1 rounded hover:bg-white/25"
      aria-label={label} title={error ? "Fullscreen blocked by browser" : label} onClick={toggle}>
      <Icon size={17} strokeWidth={2.5} />
    </button>
  )
}
