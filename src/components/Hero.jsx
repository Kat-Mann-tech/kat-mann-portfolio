import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "./Hero.css";
import Polaroid from "./Polaroid";
import katPortrait from "../assets/kat-portrait.webp";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        {/* HERO TEXT */}

        <div className="hero-content">
          <p className="hero-label">// HELLO, WORLD!</p>

          <h1 className="hero-heading">
            Designs for people.
            <span>Driven by purpose.</span>
          </h1>

          <p className="hero-role">Frontend Developer | UI/UX Design</p>

          <p className="hero-intro">
            I'm Kat Mann. Combining creativity, technology and a people-first
            approach to build meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="hero-btn-primary">
              Explore my work <FiArrowUpRight />
            </Link>

            <Link to="/cv" className="hero-btn-secondary">
              View my CV
            </Link>
          </div>
        </div>

        {/* HERO VISUALS */}

        <div className="hero-visuals">
          <Polaroid
            src={katPortrait}
            alt="Kat Mann smiling outdoors"
            caption="Hi, I'm Kat! ♡"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
