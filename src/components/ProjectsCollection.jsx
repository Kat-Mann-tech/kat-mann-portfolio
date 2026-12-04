import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiMonitor,
} from "react-icons/fi";

import projects from "../data/projects";
import "./ProjectsCollection.css";

function ProjectsCollection() {
  return (
    <section
      className="projects-collection"
      id="project-collection"
    >
      <div className="projects-collection-inner">

        {/* SECTION HEADER */}

        <div className="projects-collection-header">
          <p className="projects-collection-label">
            // SELECTED WORK
          </p>

          <h2>
            Ideas brought to life<span>.</span>
          </h2>

          <p className="projects-collection-intro">
            Explore the thinking, design and development
            behind each project, from the initial challenge
            to the finished product.
          </p>
        </div>

        {/* PROJECT CARDS */}

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`project-card ${
                project.featured ? "project-card-featured" : ""
              }`}
            >

              {/* PROJECT IMAGE */}

              <div className="project-card-image">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                  />
                ) : (
                  <div className="project-image-placeholder">
                    <FiMonitor aria-hidden="true" />
                    <p>Project in development</p>
                  </div>
                )}
              </div>

              {/* PROJECT CONTENT */}

              <div className="project-card-content">
                <p className="project-card-category">
                  {String(index + 1).padStart(2, "0")}
                  {" / "}
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="project-card-description">
                  {project.description}
                </p>

                <div className="project-card-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-card-links">
                  <Link
                    to={project.link}
                    className="project-case-study"
                  >
                    Explore case study
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live-link"
                    >
                      Visit live website
                      <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsCollection;