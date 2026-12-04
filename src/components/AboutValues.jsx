import {
  FiUsers,
  FiHeart,
  FiSun,
  FiBookOpen,
} from "react-icons/fi";
import "./AboutValues.css";

const values = [
  {
    icon: FiUsers,
    title: "Understanding people",
    description:
      "Listening, asking questions and understanding what people actually need.",
  },
  {
    icon: FiHeart,
    title: "Inclusive design",
    description:
      "Creating digital experiences that are accessible, intuitive and welcoming.",
  },
  {
    icon: FiSun,
    title: "Creative problem-solving",
    description:
      "Exploring different approaches and finding practical solutions to real challenges.",
  },
  {
    icon: FiBookOpen,
    title: "Continuous learning",
    description:
      "Being curious, open to feedback and willing to try something new.",
  },
];

export default function AboutValues() {
  return (
    <section className="about-values" id="values">
      <div className="about-values-inner">
        <p className="about-values-label">
          // HOW I WORK
        </p>

        <h2>
          What matters to me<span>.</span>
        </h2>

        <p className="about-values-intro">
          The principles that shape my approach to design
          and development.
        </p>

        <div className="about-values-grid">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                className="about-value-card"
                key={value.title}
              >
                <div className="about-value-icon">
                  <Icon aria-hidden="true" />
                </div>

                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}