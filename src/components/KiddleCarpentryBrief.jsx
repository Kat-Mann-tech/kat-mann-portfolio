import { FiCheckCircle } from "react-icons/fi";
import "./KiddleCarpentryBrief.css";

function KiddleCarpentryBrief() {
  const objectives = [
    "Develop a cohesive visual identity",
    "Showcase the quality and variety of previous work",
    "Communicate services clearly",
    "Build trust with potential customers",
    "Simplify customer enquiries",
  ];

  return (
    <section className="kc-brief" id="challenge">
      <div className="kc-brief-inner">
        <p className="kc-section-label">// THE BRIEF</p>

        <h2>
          Bringing craftsmanship online<span>.</span>
        </h2>

        <div className="kc-brief-grid">
          <div className="kc-brief-content">
            <p>
              With over 25 years of experience, Kiddle
              Carpentry & Roofing is an independent local
              business offering a range of carpentry,
              roofing and home improvement services.
            </p>

            <p>
              I wanted to create a professional online
              presence that reflected the quality of
              David's work, his experience and the
              personal service he offers.
            </p>

            <p>
              The aim was to balance traditional
              craftsmanship with a modern, accessible
              digital experience.
            </p>
          </div>

          <div className="kc-objectives-card">
            <h3>Key objectives.</h3>

            <ul>
              {objectives.map((objective) => (
                <li key={objective}>
                  <FiCheckCircle aria-hidden="true" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="kc-direction-card">
          <p className="kc-section-label">
            // THE DESIGN DIRECTION
          </p>

          <h3>
            Traditional craftsmanship.
            Modern digital presence.
          </h3>

          <p>
            Creating a website that feels as personal,
            approachable and established as the business
            itself.
          </p>
        </div>
      </div>
    </section>
  );
}

export default KiddleCarpentryBrief;