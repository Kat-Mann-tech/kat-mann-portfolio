import { Link } from "react-router-dom";
import { FiSearch, FiCircle, FiArrowLeft } from "react-icons/fi";
import "./MYSBeautyProgress.css";

function MYSBeautyProgress() {
  const nextSteps = [
    "Stakeholder discovery interview",
    "Competitor analysis",
    "Initial user research",
    "Defining the project scope",
  ];

  return (
    <>
      <section className="mys-progress">
        <div className="mys-progress-inner">
          <p className="mys-progress-label">
            // CURRENT PROGRESS
          </p>

          <h2>
            Understanding before designing<span>.</span>
          </h2>

          <div className="mys-progress-grid">
            <div className="mys-progress-content">
              <p>
                The project is currently in the early discovery
                phase, preparing for stakeholder discussions and
                initial research into the beauty industry and its
                users.
              </p>

              <p>
                The findings from this stage will help establish
                the project scope, identify user needs and inform
                the direction of the initial designs.
              </p>

              <div className="mys-progress-status">
                <span aria-hidden="true"></span>
                Currently in discovery
              </div>
            </div>

            <div className="mys-next-steps">
              <div className="mys-next-steps-heading">
                <FiSearch
                  className="mys-next-steps-icon"
                  aria-hidden="true"
                />

                <h3>What's next?</h3>
              </div>

              <ul>
                {nextSteps.map((step) => (
                  <li key={step}>
                    <FiCircle aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mys-closing">
        <div className="mys-closing-inner">
          <p className="mys-closing-label">
            // PROJECT IN DEVELOPMENT
          </p>

          <h2>
            More to come<span>.</span>
          </h2>

          <p className="mys-closing-description">
            This case study will be updated as the project
            progresses, documenting research findings, design
            decisions, Figma prototypes, usability testing and
            the development of the final website.
          </p>

          <div className="mys-closing-footer">
            <Link to="/projects">
              <FiArrowLeft aria-hidden="true" />
              Back to all projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default MYSBeautyProgress;