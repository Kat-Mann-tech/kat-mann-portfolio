import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiMonitor,
} from "react-icons/fi";

import "./FeaturedProjects.css";
import projects from "../data/projects";




function FeaturedProjects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const project = projects[activeIndex];

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const previousProject = () => {
    setActiveIndex(
      (prev) => (prev - 1 + projects.length) % projects.length
    );
  };

  return (
    <section
      className="featured-projects"
      aria-label="Featured projects"
    >
      <div className="featured-inner">

        <div className="featured-header">
          <p className="featured-label">// SELECTED WORK</p>

          <h2>
            From ideas to impact<span>.</span>
          </h2>

          <p className="featured-intro">
            A selection of projects bringing together creativity,
            technology and real-world problem solving.
          </p>
        </div>

        <div className="featured-card" aria-live="polite">

          <div className="featured-image">
  {project.image ? (
    <img
      src={project.image}
      alt={`${project.title} website screenshot`}
    />
  ) : (
    <>
      <FiMonitor aria-hidden="true" />
      <p>Project in development</p>
    </>
  )}
</div>

          <div className="featured-content">

            <p className="featured-category">
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="featured-description">
              {project.description}
            </p>

            <div className="featured-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <Link
              to={project.link}
              className="featured-link"
            >
              Explore case study
              <FiArrowUpRight aria-hidden="true" />
            </Link>

          </div>
        </div>

        <div className="featured-controls">

          <button
            className="carousel-arrow"
            onClick={previousProject}
            aria-label="Previous project"
          >
            <FiArrowLeft />
          </button>

          <div className="carousel-dots">
            {projects.map((item, index) => (
              <button
                key={item.id}
                className={`carousel-dot ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${item.title}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <button
            className="carousel-arrow"
            onClick={nextProject}
            aria-label="Next project"
          >
            <FiArrowRight />
          </button>

        </div>

        <Link to="/projects" className="featured-view-all">
          View all projects
          <FiArrowUpRight aria-hidden="true" />
        </Link>

      </div>
    </section>
  );
}

export default FeaturedProjects;