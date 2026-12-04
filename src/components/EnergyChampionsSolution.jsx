import { useState } from "react";
import { FiMaximize2 } from "react-icons/fi";
import ScreenshotLightbox from "./ScreenshotLightbox";

import interactionForm from "../assets/projects/energy-champions/interaction-form.jpeg";
import eventForm from "../assets/projects/energy-champions/event-form.jpeg";
import heatPumpDashboard from "../assets/projects/energy-champions/heat-pump-dashboard.png";
import heatPumpForm from "../assets/projects/energy-champions/heat-pump-form.jpeg";
import resources from "../assets/projects/energy-champions/resources.png";
import conversationStarters from "../assets/projects/energy-champions/conversation-starters.jpeg";
import helpAndSupport from "../assets/projects/energy-champions/help-and-support.png";
import dashboardDesktop from "../assets/projects/energy-champions/dashboard-desktop.webp";

import "./EnergyChampionsSolution.css";

function EnergyChampionsSolution() {
  const [selectedImage, setSelectedImage] = useState(null);
  const screenshotGroups = [
    // GUIDING CONVERSATIONS
    [
      {
        image: interactionForm,
        caption: "Log interaction",
      },
      {
        image: eventForm,
        caption: "Log event",
      },
    ],

    // TAILORED EXPERIENCES
    [
      {
        image: heatPumpDashboard,
        caption: "Heat Pump Champions dashboard",
      },
      {
        image: heatPumpForm,
        caption: "Heat Pump Champions form",
      },
    ],

    // VOLUNTEER SUPPORT
    [
      {
        image: resources,
        caption: "Resources page",
      },
      {
        image: conversationStarters,
        caption: "Conversation starters",
      },
      {
        image: helpAndSupport,
        caption: "Help and support page",
      },
    ],
  ];

  const activeGallery =
    screenshotGroups.find((group) =>
      group.some((item) => item.image === selectedImage?.image),
    ) || [];

  const renderScreenshot = (image, caption, mobile = false) => (
    <figure className={`ec-screenshot ${mobile ? "ec-mobile-screenshot" : ""}`}>
      <button
        type="button"
        className="ec-screenshot-button"
        onClick={() => setSelectedImage({ image, caption })}
        aria-label={`Enlarge ${caption}`}
      >
        <img src={image} alt={caption} loading="lazy" />

        <span className="ec-expand-icon">
          <FiMaximize2 aria-hidden="true" />
        </span>
      </button>

      <figcaption>{caption}</figcaption>
    </figure>
  );

  return (
    <section className="ec-solution" id="solution">
      <div className="ec-solution-inner">
        <p className="ec-solution-label">// THE SOLUTION</p>

        <h2>
          Designed around the volunteers<span>.</span>
        </h2>

        <p className="ec-solution-intro">
          A mobile-first application bringing data collection, conversation
          prompts, resources and volunteer engagement together in one accessible
          digital platform.
        </p>

        {/* GUIDED DATA COLLECTION */}

        <article className="ec-solution-card ec-solution-grid">
          <div className="ec-form-images">
            {renderScreenshot(interactionForm, "Log interaction", true)}

            {renderScreenshot(eventForm, "Log event", true)}
          </div>

          <div className="ec-solution-content">
            <p className="ec-feature-label">01 / DATA COLLECTION</p>

            <h3>Guiding conversations.</h3>

            <p>
              I developed structured interaction and event forms that act as
              conversation prompts, helping volunteers capture essential
              information whilst engaging with members of the public.
            </p>

            <p>
              The forms balance required and optional questions, ensuring
              essential reporting information is captured whilst allowing
              volunteers to provide additional context where appropriate.
            </p>

            <ul className="ec-feature-list">
              <li>Structured questions aligned with reporting requirements</li>
              <li>Required and optional fields</li>
              <li>Requests for further information and support</li>
              <li>Consent for follow-up research</li>
              <li>Draft-saving functionality</li>
            </ul>
          </div>
        </article>

        {/* TAILORED USER EXPERIENCES */}

        <article className="ec-solution-card ec-solution-grid">
          <div className="ec-solution-content">
            <p className="ec-feature-label">02 / TAILORED EXPERIENCES</p>

            <h3>Different roles, different needs.</h3>

            <p>
              Energy Champions and Heat Pump Champions have different
              responsibilities and reporting requirements.
            </p>

            <p>
              I developed separate views within the application, providing each
              volunteer group with relevant questions, functionality and a
              dashboard tailored to their activities.
            </p>

            <p>
              This reduces unnecessary information and creates a more focused
              experience for each group of volunteers.
            </p>
          </div>

          <div className="ec-heat-pump-images">
            {renderScreenshot(
              heatPumpDashboard,
              "Heat Pump Champions dashboard",
            )}

            {renderScreenshot(heatPumpForm, "Heat Pump Champions form", true)}
          </div>
        </article>

        {/* VOLUNTEER SUPPORT */}

        <article className="ec-solution-card">
          <div className="ec-solution-content">
            <p className="ec-feature-label">03 / VOLUNTEER SUPPORT</p>

            <h3>More than a reporting tool.</h3>

            <p>
              I wanted the application to support volunteers in their role,
              rather than simply provide a way to collect information.
            </p>
          </div>

          <div className="ec-support-grid">
            <div className="ec-support-card">
              {renderScreenshot(resources, "Resources page")}

              <h4>Useful resources.</h4>

              <p>
                Signposting to relevant organisations, for example, National
                Energy Action and Age UK, providing volunteers with information
                to share with members of the public.
              </p>
            </div>

            <div className="ec-support-card">
              {renderScreenshot(
                conversationStarters,
                "Conversation starters",
                true,
              )}

              <h4>Building confidence.</h4>

              <p>
                Conversation starters to support volunteers who may feel less
                confident initiating discussions about home energy.
              </p>
            </div>

            <div className="ec-support-card">
              {renderScreenshot(helpAndSupport, "Help and support page")}

              <h4>Help & support.</h4>

              <p>
                Clear guidance on using the application, reporting issues and
                sharing feedback to support its ongoing development.
              </p>
            </div>
          </div>
        </article>

        {/* DESIGNING FOR ENGAGEMENT */}

        <article className="ec-engagement-card">
          <div className="ec-solution-content">
            <p className="ec-feature-label">04 / DESIGNING FOR ENGAGEMENT</p>

            <h3>Making every interaction count.</h3>

            <p>
              I designed an interactive dashboard that automatically updates as
              volunteers record their activities, providing a visual
              representation of their contribution.
            </p>

            <p>
              Alongside the statistics, positive messaging recognises their
              efforts and encourages continued engagement.
            </p>
          </div>

          <div className="ec-engagement-image">
            {renderScreenshot(dashboardDesktop, "Energy Champions dashboard")}
          </div>

          <div className="ec-branding-note">
            <h4>A consistent brand experience.</h4>

            <p>
              The application incorporates the Community Energy Network's visual
              identity, including its partnership logos, colours and branding.
              Responsive layouts support use across mobile phones, tablets and
              desktop devices.
            </p>
          </div>
        </article>
      </div>

      {/* SCREENSHOT LIGHTBOX */}

      <ScreenshotLightbox
        selectedImage={selectedImage}
        onClose={() => setSelectedImage(null)}
        images={activeGallery}
        onImageChange={setSelectedImage}
      />
    </section>
  );
}

export default EnergyChampionsSolution;
