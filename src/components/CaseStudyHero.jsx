import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowDown,
  FiExternalLink,
} from "react-icons/fi";
import "./CaseStudyHero.css";

function CaseStudyHero({
  label,
  title,
  description,
  technologies,
  desktopImage,
  mobileImage,
  role,
  projectType,
  organisation,
  organisationLabel = "ORGANISATION",
  liveUrl,
}) {
  return (
    <>
      <section className="case-study-hero">
        <div className="case-study-hero-inner">
          <div className="case-study-hero-content">
            <p className="case-study-hero-label">{label}</p>

            <h1>
              {title}<span>.</span>
            </h1>

            <p className="case-study-hero-description">
              {description}
            </p>

            <div className="case-study-technologies">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="case-study-hero-links">
              <a href="#challenge">
                Explore case study
                <FiArrowDown aria-hidden="true" />
              </a>

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-study-live-link"
                >
                  Visit live website
                  <FiExternalLink aria-hidden="true" />
                </a>
              )}
            </div>

            <Link
              to="/projects"
              className="case-study-back-link"
            >
              <FiArrowLeft aria-hidden="true" />
              Back to projects
            </Link>
          </div>

          <div className="case-study-visuals">
            <div className="case-study-desktop">
              <div className="case-study-desktop-screen">
                <img
                  src={desktopImage}
                  alt={`${title} desktop interface`}
                />
              </div>

              <div
                className="case-study-laptop-base"
                aria-hidden="true"
              />
            </div>

            {mobileImage && (
              <div className="case-study-phone">
                <img
                  src={mobileImage}
                  alt={`${title} mobile interface`}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        className="case-study-info"
        aria-label="Project information"
      >
        <div className="case-study-info-inner">
          <div className="case-study-info-item">
            <p>MY ROLE</p>
            <strong>{role}</strong>
          </div>

          <div className="case-study-info-item">
            <p>PROJECT TYPE</p>
            <strong>{projectType}</strong>
          </div>

          <div className="case-study-info-item">
            <p>{organisationLabel}</p>
            <strong>{organisation}</strong>
          </div>
        </div>
      </section>
    </>
  );
}

export default CaseStudyHero;