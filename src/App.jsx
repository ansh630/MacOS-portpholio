gsap.registerPlugin(Draggable);
import gsap from "gsap";
import {Draggable } from "gsap/Draggable";
import { lazy, Suspense } from "react"
import useWindowStore from "#store/windows.js"
import { ripple } from "./utils/ripple.js"

import Doc from "#Components/Doc.jsx"
import Navbar from "#Components/Navbar.jsx"
import Welcome from "#Components/Welcome.jsx"
import { Contact, Finder, ImgFile, Photos, Resume, Terminal, TxtFile } from "#windows";
import {Safari} from "#windows";

const Game = lazy(() => import("./windows/Game.jsx"))

const App = () => {
  const playing = useWindowStore(state => state.windows.game.isOpen)
  return (
   <main onPointerDown={ripple}>
    <Navbar />
    <Welcome />
    <Doc />
    <Terminal />
    <Safari />
    <Resume />
    <Contact />
    <Photos />
    <Finder />
    <TxtFile />
    <ImgFile />
    {playing && <Suspense fallback={null}><Game /></Suspense>}
   </main>
  )
}

export default App
