import WindowControls from "#Components/windowscontrol.jsx";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import useWindowStore from "#store/windows.js";

const ImgFile = () => {
  const file = useWindowStore((state) => state.windows.imgfile.data);
  const imageUrl = file?.imageUrl ?? file?.image;

  return (
    <>
      <div id="window-header">
        <WindowControls target="imgfile" />
        <p>{file?.name ?? "Image"}</p>
        <span className="w-14" aria-hidden="true" />
      </div>

      <div className="preview">
        {imageUrl ? (
          <img src={imageUrl} alt={file?.name ?? "Selected image"} />
        ) : (
          <p className="p-6 text-sm text-gray-600">No image is available.</p>
        )}
      </div>
    </>
  );
};

const ImgFileWindow = WindowWrapper(ImgFile, "imgfile");

export default ImgFileWindow;
