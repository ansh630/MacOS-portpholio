import { useRef } from "react";
import { Tooltip } from 'react-tooltip';
import { useGSAP } from '@gsap/react';
import { dockApps } from "#constants";
import gsap from "gsap";

import useWindowStore from "#store/windows.js";
import { assetPath } from "../utils/assets.js";

const Doc = () => {
   const { openWindow, closeWindow, windows} = useWindowStore();
    const dockref = useRef(null);
    
    useGSAP(() => {
        const dock = dockref.current;
        if (!dock) return;

        const icons = dock.querySelectorAll('.dock-icon');
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const handleMouseMove = (event) => {
            if (motion.matches) return;
            const rect = dock.getBoundingClientRect();
            dock.style.setProperty("--light-x", (event.clientX - rect.left) + "px");
            dock.style.setProperty("--light-y", (event.clientY - rect.top) + "px");
            icons.forEach(icon => {
                const { left: iconLeft, width } = icon.getBoundingClientRect();
                const distance = Math.abs(event.clientX - iconLeft - width / 2);
                const intensity = Math.exp(-(distance ** 2.5) / 20000);
                gsap.to(icon, {
                    scale: 1 + 0.25 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    overwrite: "auto",
                    ease: "power1.out",
                });
            });
        };
        const resetIcons = () => icons.forEach((icon) => gsap.to(icon, {
            scale: 1, y: 0, duration: 0.3, ease: "power1.out", overwrite: "auto"
        }));
        dock.addEventListener("mousemove", handleMouseMove);
        dock.addEventListener("mouseleave", resetIcons);

        return () => {
            dock.removeEventListener("mousemove", handleMouseMove);
            dock.removeEventListener("mouseleave", resetIcons);
            gsap.killTweensOf(icons);
        };


    }, []);

    const toggleApp = (app) => {
        if (!app.canOpen) return;
        const appWindow = windows[app.id];
        if (appWindow && appWindow.isOpen) {
        closeWindow(app.id);
        } else {
        openWindow(app.id);
        }
    };
    return (
        <section id="dock">
            <div ref={dockref} className="dock-container">
                <div className="dock-glass" aria-hidden="true" />
                {dockApps.map(({ id, name, icon, canOpen }) => (
                    <div key={id} className={`relative flex justify-center ${id !== "game" ? "max-sm:hidden" : ""}`}>
                        <button type="button"
                            className="dock-button"
                            data-app={id}
                            aria-label={name} data-tooltip-id="dock-tooltip"
                            aria-haspopup={id === "game" ? "dialog" : undefined}
                            aria-expanded={windows[id]?.isOpen}
                            data-tooltip-content={name}
                            data-tooltip-delay-show={150}
                            disabled={!canOpen}
                            onClick={() => toggleApp({ id, canOpen })}>
                            <img src={assetPath(`images/${icon}`)} alt={name}
                                loading='lazy'
                                className={`dock-icon ${canOpen ? '' : 'opacity-60'}`} />
                            {id === "game" && <span className="sm:hidden">Play Bubble Pop</span>}
                        </button>
                    </div>
                ))}
                <Tooltip id="dock-tooltip" place="top" offset={24} className="tooltip" />
            </div>
        </section>
    );
}

export default Doc;
