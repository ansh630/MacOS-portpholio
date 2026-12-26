// Put the waves behind the content so they cannot intercept clicks or cover the icons.
export function ripple(event) {
  if (event.button !== 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const dock = event.target.closest(".dock-container")
  if (!dock && event.target !== event.currentTarget && !event.target.closest("#welcome")) return

  const surface = dock ? dock.querySelector(".dock-glass") : event.currentTarget
  const bounds = surface.getBoundingClientRect()
  const wave = document.createElement("span")
  wave.className = "water-ripple"
  wave.style.left = event.clientX - bounds.left + "px"
  wave.style.top = event.clientY - bounds.top + "px"
  wave.setAttribute("aria-hidden", "true")
  surface.append(wave)
  wave.animate(
    [
      { scale: 0.04, opacity: 0 },
      { scale: 0.26, opacity: 1, offset: 0.12 },
      { scale: 1, opacity: 0 },
    ],
    { duration: dock ? 740 : 1150, easing: "cubic-bezier(.18,.58,.4,1)" }
  ).onfinish = () => wave.remove()
}
