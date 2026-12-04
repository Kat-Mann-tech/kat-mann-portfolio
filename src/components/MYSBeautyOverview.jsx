import { FiUsers, FiTarget } from "react-icons/fi";
import "./MYSBeautyOverview.css";

function MYSBeautyOverview() {
  const objectives = [
    "Understand the needs of clients and prospective students",
    "Develop a cohesive digital brand experience",
    "Present treatments and training opportunities clearly",
    "Explore ways to simplify the booking journey",
    "Create an accessible, responsive website",
  ];

  return (
    <section className="mys-overview" id="mys-overview">
      <div className="mys-overview-inner">
        <p className="mys-overview-label">// THE PROJECT</p>

        <h2>
          Starting with people<span>.</span>
        </h2>

        <div className="mys-overview-grid">
          <div className="mys-overview-content">
            <p>
              MYS Beauty is an independent beauty business offering
              brow and lash treatments alongside professional Korean 
              Lash Lift training.
            </p>

            <p>
              The project will explore how a dedicated website can
              support the needs of the business, its clients and
              prospective students.
            </p>

            <p>
              Rather than beginning with visual design or development,
              the focus will initially be on understanding the people
              who will use the website, their needs and their existing
              experiences.
            </p>

            <div className="mys-research-card">
              <FiUsers aria-hidden="true" />

              <h3>Research-led design.</h3>

              <p>
                Using human-centred design principles to ensure
                design decisions are informed by real user needs.
              </p>
            </div>
          </div>

          <div className="mys-objectives-card">
            <h3>
              Initial project objectives<span>.</span>
            </h3>

            <ul>
              {objectives.map((objective) => (
                <li key={objective}>
                  <FiTarget aria-hidden="true" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>

            <p className="mys-objectives-note">
              These objectives will be refined following stakeholder
              and user research.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MYSBeautyOverview;