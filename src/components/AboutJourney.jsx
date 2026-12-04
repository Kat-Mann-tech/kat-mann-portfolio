import {
  FiHeart,
  FiBookOpen,
  FiAward,
  FiUsers,
  FiArrowDown,
} from "react-icons/fi";
import { LuEar } from "react-icons/lu";

import childhoodFamily from "../assets/about/childhood-family.webp";

import "./AboutJourney.css";

function AboutJourney() {
  return (
    <section className="about-journey" id="my-journey">
      <div className="about-journey-inner">
        <div className="journey-heading">
          <p className="journey-label">// MY JOURNEY</p>

          <h2>
            The road to tech<span>.</span>
          </h2>

          <p className="journey-intro">
            A slightly unconventional career, shaped by people, experiences and
            a curiosity about the world.
          </p>
        </div>

        <div className="journey-timeline">
          {/* CHAPTER ONE */}

          <article className="journey-chapter">
            <div className="journey-marker">01</div>

            <div className="journey-text">
              <p className="chapter-label">MATLOCK, BRAZIL & BATH</p>

              <h3>Where it all began.</h3>

              <p>
                I grew up in Matlock, Derbyshire, before swapping the
                countryside for Brazil, where I spent my gap year teaching music
                to children in the favelas.
              </p>

              <p>
                It was an opportunity to experience a different culture, share
                my love of music and step outside my comfort zone.
              </p>

              <p>
                On returning to the UK, I went on to study for a BA (Hons) in
                Music at Bath Spa University.
              </p>
            </div>

            <div className="journey-photos">
              <figure className="journey-polaroid family-photo">
                <img
                  src={childhoodFamily}
                  alt="A childhood family photograph"
                  loading="lazy"
                />

                <figcaption>Where it all began ♡</figcaption>
              </figure>

              <span className="journey-photo-sparkle" aria-hidden="true">
                ✦
              </span>
            </div>
          </article>

          {/* CHAPTER TWO */}

          <article className="journey-chapter">
            <div className="journey-marker">02</div>

            <div className="journey-career-card">
              <FiHeart className="career-heart" />

              <h3>People have always been at the heart of what I do.</h3>

              <div className="career-card-items">
                <div>
                  <LuEar />
                  <span>RNID</span>
                </div>

                <div>
                  <FiBookOpen />
                  <span>Special educational needs</span>
                </div>

                <div>
                  <FiAward />
                  <span>MSc Social Work</span>
                </div>

                <div>
                  <FiUsers />
                  <span>Headway</span>
                </div>
              </div>

              <p className="career-card-caption">
                A career built around helping others ♡
              </p>
            </div>

            <div className="journey-text">
              <p className="chapter-label">FINDING MY DIRECTION</p>

              <h3>Discovering my passion for people.</h3>

              <p>
                My early career involved supporting deaf adults with learning
                disabilities at the RNID, before working as a learning support
                assistant in a special needs school.
              </p>

              <p>
                My love of travel then took me to Paris, where I spent a year
                living with a family and working as an au pair.
              </p>

              <p>
                I returned to the UK to complete my MSc in Social Work at the
                University of Bristol, before joining Headway to support adults
                with head injuries.
              </p>

              <p>
                These experiences taught me the importance of listening,
                understanding individual needs and finding creative ways to
                overcome barriers.
              </p>
            </div>
          </article>

          {/* CHAPTER THREE INTRODUCTION */}

          <article className="journey-chapter journey-final-chapter">
            <div className="journey-marker">03</div>

            <div className="journey-next-chapter">
              <p className="chapter-label">A CAREER WITH PURPOSE</p>

              <h3>Supporting survivors, advocating for change.</h3>

              <p>
                My journey then took me to Women's Aid, where I spent nine years
                supporting survivors of domestic abuse, helping to expand
                digital support services and raising awareness through national
                media and public speaking.
              </p>

              <a href="#womens-aid">
                The next chapter <FiArrowDown />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default AboutJourney;
