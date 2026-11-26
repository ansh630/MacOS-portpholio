import { useState } from "react";
import clsx from "clsx";
import { ArrowLeft, ChevronRight, ExternalLink, Search } from "lucide-react";
import WindowControls from "#Components/windowscontrol.jsx";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import { locations } from "#constants";
import useLocationStore from "#store/location";
import useWindowStore from "#store/windows.js";

const Finder = () => {
  const { activeLocation = locations.work, setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();
  const [history, setHistory] = useState([]);

  const selectLocation = (location) => {
    setHistory([]);
    setActiveLocation(location);
  };

  const openItem = (item) => {
    if (item.kind === "folder") {
      setHistory((previous) => [...previous, activeLocation]);
      setActiveLocation(item);
      return;
    }

    if (item.fileType === "pdf") {
      openWindow("resume");
    } else if (item.fileType === "txt") {
      openWindow("txtfile", item);
    } else if (item.fileType === "img") {
      openWindow("imgfile", item);
    } else if (item.fileType === "video") {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    }
  };

  const goBack = () => {
    const previousLocation = history.at(-1);
    if (!previousLocation) return;

    setHistory((previous) => previous.slice(0, -1));
    setActiveLocation(previousLocation);
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="finder" />
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded p-1 hover:bg-gray-200 disabled:opacity-40"
            onClick={goBack}
            disabled={history.length === 0}
            aria-label="Go back"
          >
            <ArrowLeft className="icon" />
          </button>
          <h2 className="font-semibold text-gray-700">{activeLocation.name}</h2>
        </div>
        <Search className="icon" aria-hidden="true" />
      </div>

      <div className="bg-white flex h-[30rem]">
        <aside className="sidebar">
          <div>
            <h3>Favorites</h3>
            <ul>
              {Object.values(locations).map((location) => (
                <li
                  key={location.id}
                  onClick={() => selectLocation(location)}
                  className={clsx(
                    location.id === activeLocation.id ? "active" : "not-active",
                  )}
                >
                  <img src={location.icon} className="w-4" alt="" />
                  <p className="text-sm font-medium truncate">{location.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="content">
          {activeLocation.children?.length ? (
            <ul>
              {activeLocation.children.map((item) => (
                <li
                  key={`${item.id}-${item.name}`}
                  className={clsx(item.position, "group cursor-pointer")}
                  role="button"
                  tabIndex={0}
                  onClick={() => openItem(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openItem(item);
                    }
                  }}
                >
                  <img src={item.icon} alt="" />
                  <p className="truncate">{item.name}</p>
                  {item.kind === "folder" && (
                    <ChevronRight className="absolute -right-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                  )}
                  {item.fileType === "url" && (
                    <ExternalLink className="absolute -right-4 top-1/2 size-3 -translate-y-1/2 text-gray-400" />
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">This folder is empty.</p>
          )}
        </div>
      </div>
    </>
  );
};

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;
