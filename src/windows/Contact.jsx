import { ArrowUpRight } from "lucide-react";
import WindowControls from "#Components/windowscontrol.jsx";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import { socials } from "#constants";

const contactLinks = socials.filter(
  (social) => social?.text && social?.icon && social?.link,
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
          For collaborations, questions, or opportunities, connect through one of these profiles.
        </p>

        <ul className="contact-links" aria-label="Contact profiles">
          {contactLinks.map(({ id, text, icon, bg, link }) => (
            <li key={id}>
              <a
                className="contact-link"
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${text} in a new tab`}
              >
                <span className="contact-link-top">
                  <span
                    className="contact-link-icon"
                    style={{ backgroundColor: bg || "#4b5563" }}
                    aria-hidden="true"
                  >
                    <img src={icon} alt="" className="size-6 object-contain" />
                  </span>
                  <ArrowUpRight className="contact-link-arrow" size={20} aria-hidden="true" />
                </span>
                <span className="contact-link-label">
                  <strong>{text}</strong>
                  <span>Open {text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
