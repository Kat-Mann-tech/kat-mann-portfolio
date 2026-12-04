import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowLeft, FiPenTool } from "react-icons/fi";
import "./MYSBeautyHero.css";

function MYSBeautyHero() {
  const technologies = ["Figma", "React", "CSS", "Acuity Scheduling"];

  return (
    <>
      <section className="mys-hero">
        <div className="mys-hero-inner">
          <div className="mys-hero-content">
            <p className="mys-hero-label">
              // 03 - UI/UX DESIGN & DEVELOPMENT
            </p>

            <h1>
              MYS Beauty<span>.</span>
            </h1>

            <p className="mys-hero-description">
              A user-centred website for an independent beauty and
              training business, combining thoughtful design with
              an intuitive digital experience.
            </p>

            <div className="mys-hero-technologies">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <a href="#mys-overview" className="mys-hero-button">
              Explore case study <FiArrowDown aria-hidden="true" />
            </a>

            <Link to="/projects" className="mys-back-link">
              <FiArrowLeft aria-hidden="true" /> Back to projects
            </Link>
          </div>

          <div className="mys-hero-visual">
            <div className="mys-design-card">
              <FiPenTool
                className="mys-design-icon"
                aria-hidden="true"
              />

              <h2>
                Design in progress<span>.</span>
              </h2>

              <p>
                From understanding people to designing their experience.
              </p>

              <div className="mys-status">
                <span className="mys-status-dot"></span>
                Discovery phase
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mys-info-strip" aria-label="Project details">
        <div className="mys-info-inner">
          <div className="mys-info-item">
            <p>MY ROLE</p>
            <h2>UI/UX Design & Development</h2>
          </div>

          <div className="mys-info-item">
            <p>PROJECT TYPE</p>
            <h2>Responsive Business Website</h2>
          </div>

          <div className="mys-info-item">
            <p>CLIENT</p>
            <h2>MYS Beauty</h2>
          </div>
        </div>
      </section>
    </>
  );
}

export default MYSBeautyHero;