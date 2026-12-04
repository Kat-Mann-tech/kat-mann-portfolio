import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiImage,
  FiGlobe,
  FiSearch,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";

import "./KiddleCarpentryOutcomes.css";

function KiddleCarpentryOutcomes() {
  const outcomes = [
    "A cohesive digital brand built around the existing identity",
    "A live, responsive five-page business website",
    "An interactive, filterable project gallery",
    "A dedicated customer enquiry form",
    "A maintainable foundation for future development",
  ];

  const improvements = [
    {
      icon: FiImage,
      title: "Photography",
      description:
        "Source original, higher-resolution photographs and optimise them for the web to better showcase the craftsmanship.",
    },
    {
      icon: FiGlobe,
      title: "Custom domain",
      description:
        "Connect the existing business domain to strengthen brand recognition and establish a professional web address.",
    },
    {
      icon: FiSearch,
      title: "Local SEO",
      description:
        "Improve discoverability through search engine optimisation, page metadata and Google Search Console.",
    },
  ];

  return (
    <>
      <section className="kc-outcomes">
        <div className="kc-outcomes-inner">
          <p className="kc-section-label">
            // OUTCOMES & FUTURE DEVELOPMENT
          </p>

          <h2>
            A foundation for future growth<span>.</span>
          </h2>

          <p className="kc-outcomes-intro">
            An established local business now has a
            dedicated digital presence that reflects its
            identity, showcases its craftsmanship and
            provides a direct route for customer enquiries.
          </p>

          {/* DELIVERED OUTCOMES */}

          <div className="kc-delivered-card">
            <h3>What I've delivered.</h3>

            <ul>
              {outcomes.map((outcome) => (
                <li key={outcome}>
                  <FiCheckCircle aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FUTURE DEVELOPMENT */}

          <div className="kc-future">
            <h3>Looking ahead.</h3>

            <div className="kc-future-grid">
              {improvements.map((improvement) => {
                const Icon = improvement.icon;

                return (
                  <div
                    className="kc-future-card"
                    key={improvement.title}
                  >
                    <Icon aria-hidden="true" />

                    <h4>{improvement.title}</h4>

                    <p>{improvement.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* REFLECTION */}

          <div className="kc-reflection-card">
            <h3>What I've learnt.</h3>

            <p>
              This project taught me how to develop a
              visual identity around an existing logo,
              using colour, typography and layout to
              reflect the character of a business.
            </p>

            <p>
              It also gave me practical experience of
              designing a website for a small independent
              business, where showcasing previous work,
              building trust and making contact easy are
              key priorities.
            </p>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}

      <section className="kc-next-project">
        <div className="kc-next-inner">
          <p className="kc-section-label">
            // NEXT PROJECT
          </p>

          <Link
            to="/projects/mys-beauty"
            className="kc-next-link"
          >
            <div>
              <h2>
                MYS Beauty<span>.</span>
              </h2>

              <p>
                UI/UX design & responsive website
              </p>
            </div>

            <div className="kc-next-arrow">
              <FiArrowRight aria-hidden="true" />
            </div>
          </Link>

          <div className="kc-next-footer">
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

export default KiddleCarpentryOutcomes;