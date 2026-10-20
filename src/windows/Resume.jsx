import WindowWrapper from "#hoc/windowWrapper.jsx";
import WindowControls from "#Components/windowscontrol.jsx";
import { Download } from "lucide-react";
import { pdfjs } from 'react-pdf';
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const Resume = () => {
  return (
    <>
      <div id="window-header"></div>
      <WindowControls target="resume" />
      <h2>Resume.pdf</h2>

      <a
        href="/files/resume.pdf"
        download="Resume.pdf"
        className="cursor-pointer"
        title="Download Resume"
      >
        <Download className="icon" />
      </a>
    </>
  );
}

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow; 
