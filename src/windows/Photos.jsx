import { useState } from "react";
import WindowControls from "#Components/windowscontrol.jsx";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import { gallery, photosLinks } from "#constants";

const Photos = () => {
  const [activeAlbum, setActiveAlbum] = useState("Library");
  const albumPhotos = activeAlbum === "Library" ? gallery : [];

  return (
    <>
      <div id="window-header">
        <WindowControls target="photos" />
        <h2 className="photos-title">Photos</h2>
        <span className="window-header-spacer" aria-hidden="true" />
      </div>

      <div className="photos-layout">
        <aside className="sidebar">
          <h2>Albums</h2>
          <ul>
            {photosLinks.map(({ id, icon, title }) => (
              <li key={id}>
                <button
                  type="button"
                  className={activeAlbum === title ? "active" : ""}
                  aria-pressed={activeAlbum === title}
                  onClick={() => setActiveAlbum(title)}
                >
                  <img src={icon} alt="" />
                  <span>{title}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="gallery">
          <div className="gallery-heading">
            <div>
              <p>YOUR PHOTOS</p>
              <h3>{activeAlbum}</h3>
            </div>
            <span>{albumPhotos.length} photos</span>
          </div>

          {albumPhotos.length ? (
            <ul aria-label={`${activeAlbum} photos`}>
              {albumPhotos.map(({ id, img }) => (
                <li key={id}>
                  <img src={img} alt={`Gallery photo ${id}`} loading="lazy" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="gallery-empty">No photos in this album yet.</p>
          )}
        </div>
      </div>
    </>
  );
};

const PhotosWindow = WindowWrapper(Photos, "photos");

export default PhotosWindow;
