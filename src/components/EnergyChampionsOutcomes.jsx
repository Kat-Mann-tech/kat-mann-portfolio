import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiCheck,
  FiArrowRight,
  FiArrowLeft,
  FiSun,
} from "react-icons/fi";

import "./EnergyChampionsOutcomes.css";

function EnergyChampionsOutcomes() {
  return (
    <>
      <section className="ec-outcomes" id="outcomes">
        <div className="ec-outcomes-inner">
          <div className="ec-outcomes-header">
            <p className="ec-outcomes-label">
              // OUTCOMES & REFLECTIONS
            </p>

            <h2>
              From an idea to a working application<span>.</span>
            </h2>

            <p>
              What began as a conversation about data collection
              developed into a live application supporting
              community energy volunteers.
            </p>
          </div>

          <div className="ec-outcomes-grid">
            {/* WHAT I'VE DELIVERED */}

            <article className="ec-outcomes-card ec-delivered">
              <FiCheckCircle
                className="ec-outcomes-icon"
                aria-hidden="true"
              />

              <h3>What I've delivered.</h3>

              <ul>
                <li>
                  <FiCheck aria-hidden="true" />
                  A live, responsive application
                </li>

                <li>
                  <FiCheck aria-hidden="true" />
                  Structured data collection
                </li>

                <li>
                  <FiCheck aria-hidden="true" />
                  Tailored volunteer experiences
                </li>

                <li>
                  <FiCheck aria-hidden="true" />
                  Interactive activity dashboards
                </li>

                <li>
                  <FiCheck aria-hidden="true" />
                  Improvements informed by user feedback
                </li>
              </ul>
            </article>

            {/* WHAT I'VE LEARNT */}

            <article className="ec-outcomes-card ec-learnt">
              <FiSun
                className="ec-outcomes-icon"
                aria-hidden="true"
              />

              <h3>What I've learnt.</h3>

              <p>
                The importance of understanding the problem
                before deciding on a solution.
              </p>

              <p>
                Balancing organisational requirements with
                the needs of real users.
              </p>

              <p>
                Recognising that development doesn't end
                at launch.
              </p>
            </article>
          </div>

          {/* FUTURE DEVELOPMENT */}

          <article className="ec-looking-ahead">
            <h3>Looking ahead.</h3>

            <p>
              The application continues to evolve, with
              opportunities to refine data collection,
              explore appropriate access to submitted
              information and make further improvements
              informed by volunteer feedback.
            </p>
          </article>
        </div>
      </section>

      {/* PROJECT NAVIGATION */}

      <section
        className="ec-next-project"
        aria-label="Project navigation"
      >
        <div className="ec-next-project-inner">
          <p className="ec-next-project-label">
            // NEXT PROJECT
          </p>

          <Link
            to="/projects/kiddle-carpentry"
            className="ec-next-project-link"
          >
            <div>
              <h2>Kiddle Carpentry.</h2>
              <p>Responsive business website</p>
            </div>

            <span className="ec-next-project-arrow">
              <FiArrowRight aria-hidden="true" />
            </span>
          </Link>

          <div className="ec-next-project-footer">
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

export default EnergyChampionsOutcomes;