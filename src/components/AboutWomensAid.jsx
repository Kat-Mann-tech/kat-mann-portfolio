import {
  FiClipboard,
  FiHeart,
  FiBookOpen,
  FiArrowUpRight,
} from "react-icons/fi";

import frontlinePhoto from "../assets/about/womens-aid-frontline.jpeg";
import marchPhoto from "../assets/about/womens-aid-march.jpeg";
import signPhoto from "../assets/about/womens-aid-sign.jpeg";

import "./AboutWomensAid.css";

const resources = [
  {
    title: "Relationship Questionnaire",
    description:
      "Created content for an online questionnaire to help people recognise the signs of domestic abuse within their relationships.",
    icon: FiClipboard,
    link: "https://www.womensaid.org.uk/am-i-experiencing-domestic-abuse/",
  },
  {
    title: "Love Respect",
    description:
      "Contributed to digital content helping young people recognise unhealthy and abusive relationship behaviours.",
    icon: FiHeart,
    link: "https://loverespect.co.uk/advice/advice-18-24/is-the-silent-treatment-abuse/",
  },
  {
    title: "The Survivors' Handbook",
    description:
      "Contributed to the handbook through proofreading, supporting the provision of clear and accessible information for survivors.",
    icon: FiBookOpen,
    link: "https://www.womensaid.org.uk/information-support/the-survivors-handbook/",
  },
];

function AboutWomensAid() {
  return (
    <section className="womens-aid-section" id="womens-aid">
      <div className="womens-aid-inner">

        {/* SECTION HEADING */}

        <div className="womens-aid-heading">
          <p className="womens-aid-label">
            // MY TIME AT WOMEN'S AID
          </p>

          <h2>
            How my frontline experience has shaped my work
            <span>.</span>
          </h2>
        </div>

        {/* INTRODUCTION */}

        <div className="womens-aid-intro">
          <div className="womens-aid-story">
            <p>
              My time at Women's Aid began on the National
              Domestic Violence Helpline, before I became
              part of the team delivering a new online
              Live Chat service for survivors of domestic
              abuse.
            </p>

            <p>
              What started as a small service grew
              into a much larger digital support service.
              When lockdown hit, demand increased
              significantly as survivors found themselves
              isolated with their abusers.
            </p>

            <p>
              I progressed into a senior role, supporting
              colleagues and helping to meet the growing
              demand for online support. I also became a
              media spokesperson, raising awareness of
              domestic abuse and the barriers survivors
              face when seeking help.
            </p>

            <p>
              Working directly with survivors showed me
              just how important accessible, intuitive
              and thoughtfully designed digital services
              can be.
            </p>
          </div>

          <div className="womens-aid-frontline">
            <figure className="wa-polaroid">
              <img
                src={frontlinePhoto}
                alt="Working on the frontline at Women's Aid"
                loading="lazy"
              />

              <figcaption>
                On the frontline ♡
              </figcaption>
            </figure>

            <span className="wa-sparkle" aria-hidden="true">
              ✦
            </span>
          </div>
        </div>

        {/* IMPACT CARDS */}

        <div className="wa-impact-grid">
          <article className="wa-impact-card wa-national">
            <span className="wa-impact-title">
              National reach
            </span>

            <p>
              Raising awareness of domestic abuse through
              national media, public speaking and advocacy.
            </p>
          </article>

          <article className="wa-impact-card wa-demand">
            <span className="wa-impact-title">
              41%
            </span>

            <p>
              Increase in demand for Live Chat during
              lockdown, driving the expansion of digital
              support services.
            </p>
          </article>
        </div>

        {/* DIGITAL RESOURCES */}

        <div className="wa-resources">
          <p className="womens-aid-label">
            // DIGITAL RESOURCES & IMPACT
          </p>

          <h3>
            Making information more accessible<span>.</span>
          </h3>

          <p className="wa-resources-intro">
            Alongside frontline support, I contributed to
            digital resources designed to help people
            recognise domestic abuse, understand their
            experiences and access information and support.
          </p>

          <div className="wa-resource-grid">
            {resources.map((resource) => {
              const Icon = resource.icon;

              return (
                <article
                  className="wa-resource-card"
                  key={resource.title}
                >
                  <div className="wa-resource-icon">
                    <Icon aria-hidden="true" />
                  </div>

                  <h4>{resource.title}</h4>

                  <p>{resource.description}</p>

                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${resource.title} (opens in a new tab)`}
                  >
                    View resource <FiArrowUpRight />
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        {/* ADVOCACY PHOTOGRAPHS */}

        <div className="wa-photo-grid">
          <figure className="wa-event-photo wa-march">
            <img
              src={marchPhoto}
              alt="Marching with Women's Aid"
              loading="lazy"
            />

            <figcaption>
              Standing together for change ♡
            </figcaption>
          </figure>

          <figure className="wa-event-photo wa-sign">
            <img
              src={signPhoto}
              alt="Attending a Women's Aid event"
              loading="lazy"
            />

            <figcaption>
              Surrounded by inspiring women ♡
            </figcaption>
          </figure>
        </div>

        {/* CONNECTION TO DESIGN AND DEVELOPMENT */}

        <div className="wa-reflection">
          <FiHeart
            className="wa-reflection-icon"
            aria-hidden="true"
          />

          <div>
            <p className="wa-reflection-label">
              // BRINGING IT ALL TOGETHER
            </p>

            <h3>
              Why this matters to my work today.
            </h3>

            <p>
              Understanding user needs, recognising
              barriers and putting people first have been central
              to my career.
            </p>

            <p>
              My experiences at Women's Aid continue to
              shape my approach to design and development.
              I believe technology should be accessible,
              intuitive and built around the people who
              use it.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutWomensAid;