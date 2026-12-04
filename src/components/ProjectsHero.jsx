import {
  FiArrowDown,
  FiSearch,
  FiPenTool,
  FiCode,
  FiGlobe,
} from "react-icons/fi";

import "./ProjectsHero.css";

function ProjectsHero() {
  return (
    <section className="projects-hero">
      <div className="projects-hero-inner">

        {/* HERO CONTENT */}

        <div className="projects-hero-content">
          <p className="projects-hero-label">
            // MY PORTFOLIO
          </p>

          <h1>
            From ideas to <span>impact.</span>
          </h1>

          <p className="projects-hero-description">
            A collection of digital projects combining creativity,
            technology and a people-first approach to solving
            real-world problems.
          </p>

          <p className="projects-hero-description">
            From initial ideas and user research to design,
            development and deployment, here's what I've been
            working on.
          </p>

          <div className="projects-hero-links">
            <a href="#project-collection">
              Explore my projects
              <FiArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* DESIGN & DEVELOPMENT PROCESS */}

        <div className="projects-process">

          <div className="process-card process-discover">
            <FiSearch
              className="process-icon"
              aria-hidden="true"
            />

            <div className="process-content">
              <h2>01. Discover</h2>
              <p>Understand the people and needs.</p>
            </div>
          </div>

          <div className="process-card process-design">
            <FiPenTool
              className="process-icon"
              aria-hidden="true"
            />

            <div className="process-content">
              <h2>02. Design</h2>
              <p>Make ideas tangible.</p>
            </div>
          </div>

          <div className="process-card process-develop">
            <FiCode
              className="process-icon"
              aria-hidden="true"
            />

            <div className="process-content">
              <h2>03. Develop</h2>
              <p>Bring ideas to life.</p>
            </div>
          </div>

          <div className="process-card process-deliver">
            <FiGlobe
              className="process-icon"
              aria-hidden="true"
            />

            <div className="process-content">
              <h2>04. Deliver</h2>
              <p>Deliver a working solution</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ProjectsHero;