import {
  FiBriefcase,
  FiUsers,
  FiCheckCircle,
  FiMessageCircle,
} from "react-icons/fi";

import "./EnergyChampionsDiscovery.css";

const organisationNeeds = [
  "Consistent and accurate data collection",
  "Data aligned with targets and KPIs",
  "Identification of follow-up opportunities",
  "Recording consent for research and further support",
  "Accessible data for reporting and evaluation",
];

const volunteerNeeds = [
  "Quick and convenient access whilst out in the community",
  "Clear prompts to guide conversations",
  "Reduced administrative burden",
  "Useful resources and signposting information",
  "An intuitive and encouraging user experience",
];

function EnergyChampionsDiscovery() {
  return (
    <section className="ec-discovery" id="discovery">
      <div className="ec-discovery-inner">
        <p className="ec-discovery-label">
          // DISCOVERY
        </p>

        <h2>
          Understanding the users<span>.</span>
        </h2>

        <div className="ec-discovery-intro">
          <p>
            I began by working with the Community Energy
            Network team to understand their reporting
            requirements, operational processes and the
            information they needed to collect.
          </p>

          <p>
            The team developed a set of questions aligned
            with their reporting requirements, which I
            translated into a structured digital experience.
            The application needed to balance two distinct
            sets of user needs.
          </p>
        </div>

        <div className="ec-discovery-grid">
          {/* ORGANISATIONAL NEEDS */}

          <article className="ec-user-card ec-organisation">
            <FiBriefcase
              className="ec-user-icon"
              aria-hidden="true"
            />

            <h3>The organisation.</h3>

            <p className="ec-user-subtitle">
              Community Energy Network team
            </p>

            <ul className="ec-user-needs">
              {organisationNeeds.map((need) => (
                <li key={need}>
                  <FiCheckCircle aria-hidden="true" />
                  <span>{need}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* VOLUNTEER NEEDS */}

          <article className="ec-user-card ec-volunteers">
            <FiUsers
              className="ec-user-icon"
              aria-hidden="true"
            />

            <h3>The volunteers.</h3>

            <p className="ec-user-subtitle">
              Energy Champions & Heat Pump Champions
            </p>

            <ul className="ec-user-needs">
              {volunteerNeeds.map((need) => (
                <li key={need}>
                  <FiCheckCircle aria-hidden="true" />
                  <span>{need}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* ONGOING USER FEEDBACK */}

        <article className="ec-discovery-feedback">
          <div className="ec-feedback-heading">
            <FiMessageCircle aria-hidden="true" />
            <h3>An ongoing conversation.</h3>
          </div>

          <p>
            Following the initial launch, I gathered feedback 
            from Energy Champions to identify
            usability improvements and better understand
            how the application fits into their day-to-day
            activities.
          </p>
        </article>
      </div>
    </section>
  );
}

export default EnergyChampionsDiscovery;