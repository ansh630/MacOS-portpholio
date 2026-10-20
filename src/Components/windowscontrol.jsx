import useWindowStore from "#store/windows.js";

const WindowControls = ({ target }) => {
  const { closeWindow } = useWindowStore();

  return (
    <div className="window-controls" aria-label="Window controls">
      <button
        type="button"
        className="close"
        aria-label="Close window"
        onClick={() => closeWindow(target)}
      />
      <button type="button" className="minimize" aria-label="Minimize window" />
      <button type="button" className="maximize" aria-label="Maximize window" />
    </div>
  );
};

export default WindowControls;
