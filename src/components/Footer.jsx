import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";
import "./Footer.css";
import Logo from "./Logo";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-main">
          {/* BRAND AND SOCIAL LINKS */}

          <div className="footer-brand">
            <Logo />

            <p className="footer-role">Frontend Developer | UI/UX Design</p>

            <p className="footer-location">Based in Bristol, UK.</p>

            <div className="footer-socials">
              <a
                href="https://github.com/Kat-Mann-Tech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href="https://linkedin.com/in/kat-mann-677920294"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>

              <Link to="/contact" aria-label="Contact me">
                <FiMail />
              </Link>
            </div>
          </div>

          {/* NAVIGATION */}

          <nav className="footer-links" aria-label="Footer navigation">
            <h3>Explore</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/cv">CV</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          {/* FEATURED PROJECTS */}

          <nav className="footer-links" aria-label="Featured projects">
            <h3>Featured projects</h3>

            <Link to="/projects/energy-champions">Energy Champions</Link>

            <Link to="/projects/kiddle-carpentry">Kiddle Carpentry</Link>

            <Link to="/projects/mys-beauty">MYS Beauty</Link>
          </nav>
        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Kat Mann</p>

          <Link to="/privacy" className="footer-privacy">
            Privacy notice
          </Link>

          <p className="footer-credit">
            Designed & developed by me
            <FiHeart aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
