import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { assetPath } from "../utils/assets.js"

gsap.registerPlugin(useGSAP)

const FONT_WEIGHTS = {
  subtitle: { min: 375, max: 650 },
  name: { min: 560, max: 820 },
  title: { min: 530, max: 900 },
}

const renderText = (text, type) => {
  return [...text].map((char, index) => (
    <span
      key={`${char}-${index}`}
      className="inline-block"
      data-weight={type}
      style={{ fontVariationSettings: `"wght" ${FONT_WEIGHTS[type].min}` }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ))
}

const setupTextHover = (container) => {
  if (!container) return () => {}

  const letters = [...container.querySelectorAll("span")]

  const animateLetter = (letter, weight, duration = 0.25) => {
    gsap.to(letter, {
      duration,
      ease: "power2.out",
      overwrite: "auto",
      fontVariationSettings: `"wght" ${Math.round(weight)}`,
    })
  }

  const handleMouseMove = (event) => {
    const mouseX = event.clientX

    letters.forEach((letter) => {
      const { min, max } = FONT_WEIGHTS[letter.dataset.weight]
      const { left, width } = letter.getBoundingClientRect()
      const distance = Math.abs(mouseX - (left + width / 2))
      const intensity = Math.exp(-(distance ** 2) / 20000)

      animateLetter(letter, min + (max - min) * intensity)
    })
  }

  const handleMouseLeave = () => {
    letters.forEach((letter) => animateLetter(letter, FONT_WEIGHTS[letter.dataset.weight].min, 0.3))
  }

  container.addEventListener("mousemove", handleMouseMove)
  container.addEventListener("mouseleave", handleMouseLeave)

  return () => {
    container.removeEventListener("mousemove", handleMouseMove)
    container.removeEventListener("mouseleave", handleMouseLeave)
    gsap.killTweensOf(letters)
  }
}

const Welcome = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)

  useGSAP(
    () => {
      const cleanupTitle = setupTextHover(titleRef.current)
      const cleanupSubtitle = setupTextHover(subtitleRef.current)

      return () => {
        cleanupTitle()
        cleanupSubtitle()
      }
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="welcome"
      ref={sectionRef}
      className="font-georama whitespace-nowrap"
    >
      <img
        src={assetPath("images/gal1.jpeg")}
        alt="Anshuman Mishra"
        className="mb-[min(1.5rem,4dvh)] size-[clamp(3rem,12dvh,8.75rem)] rounded-full border-[3px] border-white object-cover shadow-xl"
      />
      <p ref={subtitleRef} className="text-[min(1.875rem,5vw,6dvh)] leading-tight">
        {renderText("Hey, I am ", "subtitle")}
        <strong>{renderText("Anshuman", "name")}</strong>
        {renderText("! Welcome to my", "subtitle")}
      </p>

      <h1
        ref={titleRef}
        className="mt-[min(1.75rem,4dvh)] w-fit text-[min(8rem,20vw,20dvh)] leading-none italic transition-transform duration-300 hover:scale-105"
      >
        {renderText("Portfolio", "title")}
      </h1>
    </section>
  )
}

export default Welcome
