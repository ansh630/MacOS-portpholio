import { ArrowUpRight } from "lucide-react";
import WindowControls from "#Components/windowscontrol.jsx";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import { socials } from "#constants";
import { assetPath } from "../utils/assets.js";

const githubProfile = socials.find(
  (social) => social?.text === "Github" && social.link,
);

const Contact = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact</h2>
        <span className="window-header-spacer" aria-hidden="true" />
      </div>

      <div className="contact-content">
        <p className="contact-eyebrow">GET IN TOUCH</p>
        <h3>Let's connect.</h3>
        <p className="contact-description">
          For collaborations, questions, or opportunities, visit my GitHub profile.
        </p>

        {githubProfile && (
          <a
            className="contact-link"
            href={githubProfile.link}
            target="_blank"
            rel="noreferrer noopener"
          >
            <span className="contact-link-icon" aria-hidden="true">
              <img src={assetPath("icons/github.svg")} alt="" className="size-6" />
            </span>
            <span className="contact-link-label">
              <strong>GitHub</strong>
              <span>@ansh630</span>
            </span>
            <ArrowUpRight className="contact-link-arrow" size={20} aria-hidden="true" />
          </a>
        )}
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
