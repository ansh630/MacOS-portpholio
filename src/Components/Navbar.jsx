import dayjs from "dayjs"
import { navIcons, navLinks } from "#constants"
import useWindowStore from "#store/windows.js"
import { assetPath } from "../utils/assets.js"
import FullscreenButton from "./FullscreenButton.jsx"

const Navbar = () => {
  const {openWindow } = useWindowStore();
  const safeNavLinks = Array.isArray(navLinks) ? navLinks : []
  const safeNavIcons = Array.isArray(navIcons) ? navIcons : []

  return <nav>
    <div>
        <img src={assetPath("images/logo.svg")} alt="Logo" />
        <p className="font-bold">Anshuman's Portfolio </p>
        <ul>
            {safeNavLinks.map(({ id, name, type }) => (
                <li key={id} onClick={() => openWindow(type)}>
                    <p>{name }</p>
                </li>
            ))}
        </ul>
    </div>

    <div>
        <FullscreenButton />
        <ul className="max-md:hidden">
            {safeNavIcons.map(({ id, img }) => (
                <li key={id}>
                    <img src={img || assetPath("icons/file.svg")} className="icon-hover" alt={`icon-${id}`} />
                </li>
            ))}
        </ul>
        <time>{dayjs().format("ddd MMM D h:mm A")}</time>

    </div>
 </nav>
  
}

export default Navbar
