import {
  FiClipboard,
  FiMessageCircle,
  FiClock,
  FiBarChart2,
  FiShield,
} from "react-icons/fi";

import "./EnergyChampionsChallenge.css";

const challenges = [
  {
    icon: FiClipboard,
    title: "Inconsistent data collection",
    description:
      "Important questions and reporting opportunities were being missed.",
  },
  {
    icon: FiMessageCircle,
    title: "Guiding conversations",
    description:
      "Volunteers needed prompts to support meaningful conversations.",
  },
  {
    icon: FiClock,
    title: "Administrative burden",
    description:
      "Recording interactions retrospectively created additional work.",
  },
  {
    icon: FiBarChart2,
    title: "Reporting requirements",
    description:
      "Data needed to align with organisational targets and KPIs.",
  },
  {
    icon: FiShield,
    title: "Consent & follow-up",
    description:
      "Capturing requests for further support and consent for follow-up research.",
  },
];

function EnergyChampionsChallenge() {
  return (
    <section className="ec-challenge" id="challenge">
      <div className="ec-challenge-inner">
        <p className="ec-challenge-label">
          // THE CHALLENGE
        </p>

        <h2>
          More than just a form<span>.</span>
        </h2>

        <div className="ec-challenge-grid">
          <div className="ec-challenge-story">
            <p>
              The project began during a team meeting, 
              where a colleague raised the need to
              improve data collection from Energy Champions -
              volunteers engaging with members of the public
              about home energy.
            </p>

            <p>
              Initially, I approached the team with the idea of
              creating a digital form, however, further
              conversations revealed a more complex challenge.
            </p>

            <p>
              Volunteers needed something that would guide their
              conversations, capture meaningful data and reduce
              the administrative burden of recording their
              activities retrospectively.
            </p>

            <p>
              I identified an opportunity to develop a
              mobile-first application that volunteers could
              access directly from their phones whilst engaging
              with their communities.
            </p>
          </div>

          <div className="ec-challenges-card">
            <h3>The key challenges.</h3>

            <ul className="ec-challenges-list">
              {challenges.map((challenge) => {
                const Icon = challenge.icon;

                return (
                  <li
                    className="ec-challenge-item"
                    key={challenge.title}
                  >
                    <Icon
                      className="ec-challenge-icon"
                      aria-hidden="true"
                    />

                    <div>
                      <h4>{challenge.title}</h4>
                      <p>{challenge.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="ec-opportunity">
          <p className="ec-opportunity-label">
            // THE OPPORTUNITY
          </p>

          <h3>
            From retrospective reporting to real-time engagement.
          </h3>

          <p>
            Creating a tool that supports volunteers during their
            conversations, rather than simply asking them to
            record information afterwards.
          </p>
        </div>
      </div>
    </section>
  );
}

export default EnergyChampionsChallenge;