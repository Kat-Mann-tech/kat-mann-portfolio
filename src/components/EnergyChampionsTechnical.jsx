import {
  FiCode,
  FiDatabase,
  FiShield,
  FiSmartphone,
  FiBarChart2,
  FiGlobe,
  FiArrowDown,
  FiLock,
} from "react-icons/fi";

import "./EnergyChampionsTechnical.css";

const technicalFeatures = [
  {
    icon: FiCode,
    title: "Frontend development",
    description:
      "React, JavaScript, reusable components and responsive CSS, creating a consistent experience across different devices.",
  },
  {
    icon: FiDatabase,
    title: "Backend & database",
    description:
      "Supabase (PostgreSQL), structured data storage, database management and dynamic data retrieval.",
  },
  {
    icon: FiShield,
    title: "Authentication & data protection",
    description:
      "Authenticated access, tailored user views and restricted visibility of personal information.",
  },
  {
    icon: FiSmartphone,
    title: "Progressive Web App",
    description:
      "Mobile-first development with the ability to access the application directly from a device's home screen.",
  },
  {
    icon: FiBarChart2,
    title: "Data & reporting",
    description:
      "Dynamic dashboard statistics, structured data collection and CSV export functionality to support organisational reporting.",
  },
  {
    icon: FiGlobe,
    title: "Deployment & maintenance",
    description:
      "Version control, application deployment, ongoing testing, debugging and iterative improvements.",
  },
];

function EnergyChampionsTechnical() {
  return (
    <section className="ec-technical">
      <div className="ec-technical-inner">
        <div className="ec-technical-header">
          <p className="ec-technical-label">// TECHNICAL IMPLEMENTATION</p>

          <h2>
            Behind the interface<span>.</span>
          </h2>

          <p className="ec-technical-intro">
            Built using React and Supabase, the application brings together
            responsive interfaces, authentication, database management and
            reporting functionality to support the needs of volunteers and the
            organisation.
          </p>
        </div>

        <div className="ec-technical-grid">
          {technicalFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="ec-technical-card" key={feature.title}>
                <Icon className="ec-technical-icon" aria-hidden="true" />

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>

        <div className="ec-architecture-card">
          <p className="ec-architecture-label">// APPLICATION ARCHITECTURE</p>

          <h3>How it works.</h3>
          

          <div className="ec-architecture-diagram">
            <div className="ec-architecture-box">
              <h4>React</h4>
              <p>User interface</p>
              <span>Forms & dashboard</span>
            </div>

            <div className="ec-architecture-arrow" aria-hidden="true">
              →
            </div>

            <div className="ec-architecture-box">
              <h4>Supabase</h4>
              <p>Authentication & API</p>
              <span>User access</span>
            </div>

            <div className="ec-architecture-arrow" aria-hidden="true">
              →
            </div>

            <div className="ec-architecture-box">
              <h4>Database</h4>
              <p>Data storage</p>
              <span>Volunteer activity</span>
            </div>
          </div>

          <div className="ec-architecture-return">
            <svg
              viewBox="0 0 900 65"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M765 5 V45 H135 V5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="8 6"
              />
              <path
                d="M125 17 L135 5 L145 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>

            <p>Data retrieval and dashboard updates</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnergyChampionsTechnical;
