import {
  FiCalendar,
  FiRefreshCw,
  FiCheckCircle,
  FiShield,
} from "react-icons/fi";

import "./EnergyChampionsFeedback.css";

function EnergyChampionsFeedback() {
  return (
    <section className="ec-feedback" id="feedback">
      <div className="ec-feedback-inner">
        <div className="ec-feedback-header">
          <p className="ec-feedback-label">
            // TESTING & ITERATION
          </p>

          <h2>
            Learning from real users<span>.</span>
          </h2>

          <p>
            Following the launch, feedback from Energy Champions
            helped identify opportunities to improve usability
            and reduce repetitive tasks.
          </p>
        </div>

        <div className="ec-feedback-grid">
          {/* AUTOMATIC DATE */}

          <article className="ec-feedback-card ec-feedback-date">
            <FiCalendar
              className="ec-feedback-icon"
              aria-hidden="true"
            />

            <h3>Automatic date selection</h3>

            <p>
              Volunteers wanted to spend less time entering the same date every time they submitted a form.
            </p>

            <div className="ec-feedback-response">
              <h4>
                <FiCheckCircle aria-hidden="true" />
                Implemented
              </h4>

              <p>
                Today's date is automatically populated,
                with the option to edit it.
              </p>
            </div>
          </article>

          {/* EVENT DETAILS */}

          <article className="ec-feedback-card ec-feedback-event">
            <FiRefreshCw
              className="ec-feedback-icon"
              aria-hidden="true"
            />

            <h3>Remembering event details</h3>

            <p>
              Repeatedly entering the same event name
              created unnecessary work.
            </p>

            <div className="ec-feedback-response">
              <h4>
                <FiCheckCircle aria-hidden="true" />
                Implemented
              </h4>

              <p>
                The most recently entered event name is
                automatically populated throughout the day,
                with the option to edit it. This resets
                the following day.
              </p>
            </div>
          </article>
        </div>

        {/* DATA PROTECTION */}

        <article className="ec-feedback-privacy">
          <FiShield
            className="ec-feedback-icon"
            aria-hidden="true"
          />

          <h3>Balancing usability and data protection.</h3>

          <p>
            Volunteers expressed a need to access previously
            submitted information to support follow-up
            conversations.
          </p>

          <p>
            This raised an important design challenge: how
            to provide useful access without compromising
            the privacy of members of the public or
            encouraging volunteers to store personal
            information outside the application.
          </p>

          <div className="ec-feedback-exploring">
            <h4>Currently exploring</h4>

            <p>
              Restricted, time-limited access to a volunteer's
              own submissions, subject to further data
              protection guidance.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default EnergyChampionsFeedback;