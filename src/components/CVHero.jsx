import { Link } from "react-router-dom";
import {
  FiDownload,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";

import "./CVHero.css";

export default function CVHero() {
  return (
    <section className="cv-hero">
      <div className="cv-hero-inner">

        <p className="cv-hero-label">
          // MY PROFESSIONAL EXPERIENCE
        </p>

        <h1 className="cv-hero-heading">
          My CV<span>.</span>
        </h1>

        <p className="cv-hero-role">
          Frontend Developer | UI/UX Design
        </p>

        <p className="cv-hero-intro">
          Combining technical skills, creativity and a
          career shaped by people.
        </p>

        {/* DOWNLOAD BUTTONS */}

        <div className="cv-hero-buttons">
          <a
            href="/cv/Kat-Mann-CV.pdf"
            download
            className="cv-btn-primary"
          >
            <FiDownload /> Download PDF
          </a>

          <a
            href="/cv/Kat-Mann-CV.docx"
            download
            className="cv-btn-secondary"
          >
            <FiDownload /> Download Word
          </a>
        </div>

        {/* PROFESSIONAL LINKS */}

        <div className="cv-hero-links">
          <span>
            <FiMapPin /> Bristol, UK
          </span>

          <a
            href="https://github.com/Kat-Mann-Tech"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub /> GitHub <FiArrowUpRight />
          </a>

          <a
            href="https://linkedin.com/in/kat-mann-677920294"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiLinkedin /> LinkedIn <FiArrowUpRight />
          </a>

          <Link to="/contact">
            <FiMail /> Get in touch <FiArrowUpRight />
          </Link>
        </div>

      </div>
    </section>
  );
}