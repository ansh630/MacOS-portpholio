import { Coffee, Donut, FolderOpen, PenTool } from "lucide-react"
import sheet from "./memes.webp"
import { SIZE } from "./pieces.js"

export const jobs = [
  {
    client: "Riya", studio: "Chai Club", icon: Coffee, color: "#66e4cd",
    brief: "Hey Anshuman! We need a Monday meme. Our team logged in at 9. Their brains are still offline.",
    reply: "The boss laughed. We’re moving the meeting to 10. Chai’s on me!",
    lines: ["ME AT THE 9 AM MEETING", "CHAI.EXE NOT FOUND"],
    alt: "A very sleepy office cat with a giant cup of chai", grid: 3,
  },
  {
    client: "Kabir", studio: "Donut Dept.", icon: Donut, color: "#ffa7c8",
    brief: "Our donut logo feels a bit small. Can you make it just a tiny bit bigger? Nothing too crazy.",
    reply: "Perfect. I can see our logo from Pune. We’re in Mumbai.",
    lines: ["WHEN THE CLIENT SAYS", "JUST A LITTLE BIGGER"],
    alt: "A proud duck presents a donut the size of a skyscraper", grid: 3,
  },
  {
    client: "Meera", studio: "Pixel Works", icon: PenTool, color: "#c8afff",
    brief: "The designers want a meme about last-minute edits. Oh, and can we get it in eight sizes by tonight?",
    reply: "Approved! Just one tiny change… kidding. Go get some sleep.",
    lines: ["JUST ONE TINY EDIT", "ME AT 2 AM"],
    alt: "A frantic octopus juggling design tools with all eight arms", grid: 4,
  },
  {
    client: "Dev", studio: "Folder Films", icon: FolderOpen, color: "#ffce5e",
    brief: "We lost the final poster in a folder full of final posters. Can you turn our pain into a meme?",
    reply: "That’s the one! I saved it as FINAL_final_v28_for_real.png.",
    lines: ["FOUND THE FINAL FILE", "FINAL_FINAL_V27.PSD"],
    alt: "A raccoon finds the right disk in an avalanche of folders", grid: 4,
  },
]

// Draw the caption into the same picture that gets cut up and downloaded.
export async function renderMeme(index) {
  const image = new Image()
  image.src = sheet
  await image.decode()
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = SIZE
  const ctx = canvas.getContext("2d")
  const half = image.naturalWidth / 2
  ctx.drawImage(image, index % 2 * half + 4, Math.floor(index / 2) * half + 4,
    half - 8, half - 8, 0, 0, SIZE, SIZE)
  ctx.font = '900 92px Impact, "Arial Black", sans-serif'
  ctx.textAlign = "center"
  ctx.lineJoin = "round"
  ctx.lineWidth = 15
  ctx.strokeStyle = "#141122"
  ctx.fillStyle = "#fff"
  jobs[index].lines.forEach((text, i) => {
    const y = i ? SIZE - 32 : 96
    ctx.strokeText(text, SIZE / 2, y, SIZE - 50)
    ctx.fillText(text, SIZE / 2, y, SIZE - 50)
  })
  const blob = await new Promise(resolve => canvas.toBlob(resolve))
  return URL.createObjectURL(blob)
}
