import {
  FiUsers,
  FiTarget,
  FiZap,
  FiPenTool,
  FiCheckSquare,
  FiRefreshCw,
  FiArrowRight,
} from "react-icons/fi";
import "./MYSBeautyMethodology.css";

function MYSBeautyMethodology() {
  const currentPhase = 0;

  const phases = [
    {
      title: "Empathise",
      icon: FiUsers,
      description: "Understanding the business and its users.",
      methods: [
        "Stakeholder interviews",
        "User interviews",
        "Competitor analysis",
      ],
    },
    {
      title: "Define",
      icon: FiTarget,
      description:
        "Translating research into a clear project direction.",
      methods: [
        "User needs",
        "Personas",
        "Problem statement",
      ],
    },
    {
      title: "Ideate",
      icon: FiZap,
      description:
        "Exploring potential solutions and experiences.",
      methods: [
        "Journey mapping",
        "Sitemap",
        "User flows",
      ],
    },
    {
      title: "Prototype",
      icon: FiPenTool,
      description: "Turning ideas into tangible designs.",
      methods: [
        "Wireframes",
        "UI style guide",
        "Interactive Figma prototype",
      ],
    },
    {
      title: "Test",
      icon: FiCheckSquare,
      description:
        "Evaluating and refining the user experience.",
      methods: [
        "Usability testing",
        "Feedback",
        "Design iteration",
      ],
    },
  ];

  return (
    <section className="mys-methodology">
      <div className="mys-methodology-inner">
        <p className="mys-methodology-label">
          // DESIGN METHODOLOGY
        </p>

        <h2>
          A human-centred approach<span>.</span>
        </h2>

        <p className="mys-methodology-intro">
          This project will follow the Design Thinking framework,
          using research, experimentation and iterative design
          to develop solutions informed by real user needs.
        </p>

        <div className="mys-process-diagram" aria-hidden="true">
          {phases.map((phase, index) => (
            <div className="mys-process-step" key={phase.title}>
              <div
                className={`mys-process-circle ${
                  index === currentPhase ? "current" : ""
                }`}
              >
                <phase.icon />
              </div>

              <span>{phase.title}</span>

              {index < phases.length - 1 && (
                <FiArrowRight className="mys-process-arrow" />
              )}
            </div>
          ))}
        </div>

        <ol className="mys-phase-list">
          {phases.map((phase, index) => (
            <li
              key={phase.title}
              className={`mys-phase-card ${
                index === currentPhase ? "current" : ""
              }`}
            >
              <div className="mys-phase-icon">
                <phase.icon aria-hidden="true" />
              </div>

              <div className="mys-phase-content">
                <div className="mys-phase-heading">
                  <span className="mys-phase-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{phase.title}</h3>
                </div>

                <p>{phase.description}</p>

                <div className="mys-phase-methods">
                  {phase.methods.map((method) => (
                    <span key={method}>{method}</span>
                  ))}
                </div>
              </div>

              <span className="mys-phase-status">
                {index === currentPhase
                  ? "Current phase"
                  : index < currentPhase
                    ? "Completed"
                    : "Planned"}
              </span>
            </li>
          ))}
        </ol>

        <div className="mys-iteration-card">
          <FiRefreshCw aria-hidden="true" />

          <div>
            <h3>An iterative process.</h3>

            <p>
              Design Thinking is not a linear process. Research,
              feedback and testing will inform ongoing improvements
              throughout the project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MYSBeautyMethodology;