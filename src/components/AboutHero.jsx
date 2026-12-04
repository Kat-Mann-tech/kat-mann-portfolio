import { FiArrowDown } from "react-icons/fi";
import aboutPortrait from "../assets/about/about-portrait.jpeg";
import "./AboutHero.css";

function AboutHero() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-hero-content">
            <p className="about-hero-label">
              // A LITTLE ABOUT ME
            </p>

            <h1>
              Curiosity, creativity and a{" "}
              <span>sense of purpose.</span>
            </h1>

            <p className="about-hero-description">
              From teaching music in Brazil to supporting
              survivors of domestic abuse, running marathons
              around the world and developing digital
              applications, my journey has been anything
              but conventional.
            </p>

            <p className="about-hero-description">
              What connects it all is a love of learning,
              creative problem-solving and making a positive
              difference to people's lives.
            </p>

            <nav
              className="about-hero-links"
              aria-label="About page sections"
            >
              <a href="#my-journey">
                My journey <FiArrowDown />
              </a>

              <a href="#womens-aid">
                Women's Aid <FiArrowDown />
              </a>

              <a href="#media">
                In the media <FiArrowDown />
              </a>

              <a href="#interests">
                Life outside tech <FiArrowDown />
              </a>
            </nav>
          </div>

          <div className="about-hero-photo">
            <figure className="about-polaroid">
              <div
                className="about-photo-tape"
                aria-hidden="true"
              />

              <img
                src={aboutPortrait}
                alt="Kat smiling with mountains in the background"
              />

              <figcaption>
                More than just code ♡
              </figcaption>
            </figure>

            <span
              className="about-sparkle sparkle-one"
              aria-hidden="true"
            >
              ✦
            </span>

            <span
              className="about-sparkle sparkle-two"
              aria-hidden="true"
            >
              ✧
            </span>
          </div>
        </div>
      </section>

      <section
        className="about-stats"
        aria-label="A few things about me"
      >
        <div className="about-stats-inner">
          <div className="about-stat">
            <strong>18+</strong>
            <p>Years in the charity sector</p>
          </div>

          <div className="about-stat">
            <strong>8</strong>
            <p>Marathons completed</p>
          </div>

          <div className="about-stat">
            <strong>404</strong>
            <p>Conventional career path not found</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutHero;