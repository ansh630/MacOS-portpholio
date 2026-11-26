import WindowControls from "#Components/windowscontrol.jsx";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import useWindowStore from "#store/windows.js";

const TxtFile = () => {
  const file = useWindowStore((state) => state.windows.txtfile.data);
  const description = Array.isArray(file?.description)
    ? file.description
    : file?.description
      ? [file.description]
      : [];

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
        <h2>{file?.name ?? "Text file"}</h2>
        <span className="w-14" aria-hidden="true" />
      </div>

      <article className="space-y-4 bg-white p-6 text-sm leading-relaxed text-gray-700">
        {file?.subtitle && <h3 className="text-lg font-semibold">{file.subtitle}</h3>}
        {file?.image && (
          <img
            src={file.image}
            alt=""
            className="max-h-40 rounded-lg object-cover"
          />
        )}
        {description.length ? (
          description.map((paragraph, index) => <p key={index}>{paragraph}</p>)
        ) : (
          <p>This file has no description.</p>
        )}
      </article>
    </>
  );
};

const TxtFileWindow = WindowWrapper(TxtFile, "txtfile");

export default TxtFileWindow;
