import { Link } from "react-router-dom";
import { FiMail, FiLinkedin } from "react-icons/fi";
import "./ContactCTA.css";

function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="contact-cta-inner">

        <p className="contact-cta-label">
          // LET'S CONNECT
        </p>

        <h2>
          Let's build something <span>meaningful.</span>
        </h2>

        <p className="contact-cta-description">
          I'm passionate about digital projects with a cause,
          combining creativity and technology to make a
          positive difference to people's lives.
        </p>

        <div className="contact-cta-buttons">

          <Link to="/contact" className="contact-cta-primary">
            <FiMail aria-hidden="true" />
            Get in touch
          </Link>

          <a
            href="https://linkedin.com/in/kat-mann-677920294"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-cta-secondary"
          >
            <FiLinkedin aria-hidden="true" />
            Connect on LinkedIn
          </a>

        </div>
      </div>
    </section>
  );
}

export default ContactCTA;