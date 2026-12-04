import { useState } from "react";
import {
  FiMic,
  FiTv,
  FiFileText,
  FiUsers,
  FiArrowUpRight,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

import crimewatchImage from "../assets/about/crimewatch.jpeg";
import netmumsImage from "../assets/about/netmums-panel.jpeg";

import "./AboutMedia.css";

const featuredMedia = [
  {
    id: 1,
    category: "Radio interview",
    title: "BBC Radio 4 – Woman's Hour",
    description:
      "Discussing child-to-parent abuse and the experiences of parents facing abuse from their children.",
    icon: FiMic,
    theme: "blue",
    link: "https://www.bbc.co.uk/sounds/play/m0014gmq",
    linkText: "Listen to interview",
    note: "From 41:37",
  },
  {
    id: 2,
    category: "Television interview",
    title: "BBC Crimewatch Live",
    description:
      "Raising awareness of coercive and controlling behaviour and helping audiences recognise the signs of domestic abuse.",
    image: crimewatchImage,
    imageAlt: "BBC Crimewatch Live television appearance",
    theme: "white",
  },
  {
    id: 3,
    category: "Panel event",
    title: "Netmums Parent Support Event",
    description:
      "Sharing frontline expertise and contributing to an expert panel discussion exploring the challenges faced by parents and families.",
    image: netmumsImage,
    imageAlt: "Netmums Parent Support Event discussion panel",
    theme: "white",
  },
    {
    id: 4,
    category: "Press interview",
    title: "The Mirror",
    description:
      "Sharing my experiences of working on the frontline of domestic abuse support and highlighting the realities survivors face behind closed doors.",
    icon: FiFileText,
    theme: "pink",
    link: "https://www.mirror.co.uk/news/uk-news/domestic-abuse-kept-behind-closed-24203065",
    linkText: "Read article",
  },
]
  const additionalMedia = [
  {
    id: 5,
    category: "Press contribution",
    title: "Marie Claire",
    description:
      "Exploring the barriers survivors face when leaving abusive relationships and reporting abuse, alongside wider societal attitudes towards domestic abuse.",
    icon: FiFileText,
    link: "https://www.marieclaire.co.uk/diddy-abuse-cassie-society-domestic-violence-power-justice",
    linkText: "Read article",
  },
  {
    id: 6,
    category: "Television collaboration",
    title: "ITV – Angela Black",
    description:
      "Working with ITV and Joanne Froggatt in connection with the television drama Angela Black, which explored domestic abuse and coercive control.",
    icon: FiTv,
  },

  {
    id: 7,
    category: "Press interview",
    title: "The Sun",
    description:
      "Sharing insights from the Women's Aid Live Chat service and the experiences of supporting survivors during lockdown.",
    icon: FiFileText,
    link: "https://www.thesun.co.uk/news/11428140/diary-of-domestic-abuse-live-chat/",
    linkText: "Read article",
  },
  {
    id: 8,
    category: "Television interviews",
    title: "BBC & ITV News",
    description:
      "Representing Women's Aid through news interviews, raising awareness of domestic abuse and the importance of specialist support services.",
    icon: FiTv,
  },
  {
    id: 9,
    category: "Advocacy event",
    title: "Mel B's MBE Celebration",
    description:
      "Representing Women's Aid at an event celebrating Mel B's recognition for her work supporting survivors of domestic abuse.",
    icon: FiUsers,
    link: "https://www.instagram.com/p/CdLOJcQoqVC/",
    linkText: "View event",
  },
  {
  id: 10,
  category: "Press contribution",
  title: "The Independent",
  description:
    "Providing specialist insight into economic abuse, helping readers recognise warning signs and understand how to support survivors.",
  icon: FiFileText,
  link: "https://www.independent.co.uk/life-style/research-ipsos-aid-refuge-b2653739.html",
  linkText: "Read article",
},
];

function MediaCard({ item }) {
  const Icon = item.icon;

  return (
    <article className={`media-card media-card--${item.theme || "white"}`}>
      {item.image && (
        <div className="media-card-image">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
          />
        </div>
      )}

      <div className="media-card-content">
        {Icon && (
          <div className="media-card-icon">
            <Icon aria-hidden="true" />
          </div>
        )}

        <p className="media-card-category">{item.category}</p>

        <h3>{item.title}</h3>

        <p className="media-card-description">
          {item.description}
        </p>

        {item.link && (
          <div className="media-card-footer">
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.linkText}
              <FiArrowUpRight aria-hidden="true" />
            </a>

            {item.note && (
              <span className="media-card-note">
                {item.note}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function AboutMedia() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="about-media-section" id="media">
      <div className="about-media-inner">
        <div className="about-media-heading">
          <p className="about-media-label">// IN THE MEDIA</p>

          <h2>
            Raising awareness<span>.</span>
          </h2>

          <p className="about-media-intro">
            During my time at Women's Aid, I had the opportunity
            to represent the organisation through national media,
            interviews and public speaking, raising awareness of
            domestic abuse and highlighting the barriers survivors
            face when seeking support.
          </p>
        </div>

        <div className="featured-media-grid">
          {featuredMedia.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </div>

        <div id="additional-media" hidden={!showMore}>
          <div className="additional-media-grid">
            {additionalMedia.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="media-button-wrapper">
          <button
            type="button"
            className="media-toggle-button"
            onClick={() => setShowMore((previous) => !previous)}
            aria-expanded={showMore}
            aria-controls="additional-media"
          >
            {showMore
              ? "Show fewer media appearances"
              : "View more media appearances"}

            {showMore ? (
              <FiChevronUp aria-hidden="true" />
            ) : (
              <FiChevronDown aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}