gsap.registerPlugin(Draggable);
import gsap from "gsap";
import {Draggable } from "gsap/Draggable";

import Doc from "#Components/Doc.jsx"
import Navbar from "#Components/Navbar.jsx"
import Welcome from "#Components/Welcome.jsx"
import { Contact, Finder, ImgFile, Photos, Resume, Terminal, TxtFile } from "#windows";
import {Safari} from "#windows";

const App = () => {
  return (
   <main> 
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
   </main>
  )
}

export default App
