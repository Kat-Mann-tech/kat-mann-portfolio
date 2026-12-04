import { useState, useEffect } from "react";
import {
  FiAward,
  FiGlobe,
  FiGift,
  FiMusic,
  FiHeart,
  FiX,
  FiMaximize2,
  FiVolume2,
  FiChevronLeft,
  FiChevronRight,
  FiInstagram,
FiArrowUpRight,
} from "react-icons/fi";

import sixStarImage from "../assets/about/marathon-six-star.jpeg";
import bostonImage from "../assets/about/marathon-boston.jpeg";
import tokyoImage from "../assets/about/marathon-tokyo.jpeg";

import sriLankaImage from "../assets/about/sri-lanka.jpeg";
import wolfImage from "../assets/about/wolf-trekking.jpeg";
import japanImage from "../assets/about/japan-sword.jpeg";

import harryPotterImage from "../assets/about/cake-harry-potter.jpeg";
import wildflowerImage from "../assets/about/cake-wildflowers.jpeg";
import weddingCakeImage from "../assets/about/cake-wedding.jpeg";
import r2d2Video from "../assets/about/cake-r2d2.mp4";
import r2d2Thumbnail from "../assets/about/cake-r2d2-thumbnail.png";

import "./AboutInterests.css";

const cakePhotos = [
  {
    image: harryPotterImage,
    caption: "Harry Potter cake",
    alt: "Handmade Harry Potter themed cake",
  },
  {
    image: wildflowerImage,
    caption: "Mum's 70th",
    alt: "Handmade wildflower and butterfly cake",
  },
  {
    image: weddingCakeImage,
    caption: "Friend's wedding",
    alt: "Handmade wedding cake",
  },
];

export default function AboutInterests() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const changePhoto = (direction) => {
    setSelectedPhoto((currentPhoto) => {
      const currentIndex = cakePhotos.indexOf(currentPhoto);

      const nextIndex =
        (currentIndex + direction + cakePhotos.length) % cakePhotos.length;

      return cakePhotos[nextIndex];
    });
  };

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedPhoto]);

  return (
    <section className="about-interests-section" id="interests">
      <div className="about-interests-inner">
        <div className="interests-heading">
          <p className="interests-label">// BEYOND THE KEYBOARD</p>

          <h2>
            Life outside tech<span>.</span>
          </h2>

          <p className="interests-intro">
            When I'm not building websites or learning something new, you'll
            usually find me planning my next adventure, baking a cake or doing a
            bit of running.
          </p>
        </div>

        <div className="interests-grid">
          {/* RUNNING */}

          <article className="interest-card interest-running">
            <FiAward className="interest-icon" aria-hidden="true" />

            <h3>My running era.</h3>

            <div className="running-stats">
              <div>
                <strong>8</strong>
                <span>Marathons completed</span>
              </div>

              <div>
                <strong>6</strong>
                <span>World Marathon Majors</span>
              </div>
            </div>

            <figure className="running-polaroid">
              <img
                src={sixStarImage}
                alt="Celebrating completing the six original World Marathon Majors"
                loading="lazy"
              />

              <figcaption>Miles, medals & memories ♡</figcaption>
            </figure>

            <p>
              What started with my first marathon in 2019 turned into an
              adventure around the world. I've completed marathons in London,
              New York, Berlin, Tokyo, Boston and Chicago, raising money for
              charity along the way.
            </p>

            <div className="running-photo-grid">
              <figure>
                <img src={bostonImage} alt="Boston Marathon" loading="lazy" />
                <figcaption>Boston</figcaption>
              </figure>

              <figure>
                <img src={tokyoImage} alt="Tokyo Marathon" loading="lazy" />
                <figcaption>Tokyo</figcaption>
              </figure>
            </div>
          </article>

          {/* TRAVEL */}

          <article className="interest-card interest-travel">
            <FiGlobe className="interest-icon" aria-hidden="true" />

            <h3>Always exploring.</h3>

            <p>
              I love discovering new places, experiencing different cultures and
              trying things that take me outside my comfort zone.
            </p>

            <figure className="travel-main-photo">
              <img
                src={sriLankaImage}
                alt="Looking out across the landscape in Sri Lanka"
                loading="lazy"
              />

              <figcaption>Exploring Sri Lanka</figcaption>
            </figure>

            <div className="travel-photo-grid">
              <figure>
                <img
                  src={wolfImage}
                  alt="Wolf trekking in Italy"
                  loading="lazy"
                />
                <figcaption>Wolf trekking in Italy</figcaption>
              </figure>

              <figure>
                <img
                  src={japanImage}
                  alt="Taking part in a sword experience in Japan"
                  loading="lazy"
                />
                <figcaption>Playing with swords in Japan</figcaption>
              </figure>
            </div>

            <p className="interest-handwritten">
              Always take the scenic route ♡
            </p>
          </article>

          {/* R2-D2 CAKE */}

          <article className="interest-card interest-r2d2">
            <div className="r2d2-content">
              <FiGift className="interest-icon" aria-hidden="true" />

              <h3>Not your average cake.</h3>

              <p>
                I love baking, particularly when it involves a creative
                challenge. My most ambitious creation was an R2-D2 cake,
                complete with a spinning head, flashing lights and a soundboard.
              </p>

              <p>
                Apparently, my love of technology started before I learnt to
                code.
              </p>

              <p className="interest-handwritten">
                All edible, minus the sound board, light, and turntable!
              </p>
            </div>

            <div className="r2d2-video-wrapper">
              <video
                className="r2d2-video"
                src={r2d2Video}
                poster={r2d2Thumbnail}
                controls
                playsInline
                preload="metadata"
                aria-label="Video of my handmade R2-D2 cake"
              />

              <p className="r2d2-sound-note">
                <FiVolume2 aria-hidden="true" />
                Sound on for the full experience!
              </p>
            </div>
          </article>

         {/* CAKE GALLERY */}

<article className="interest-card interest-baking">
  <h3>A little more creativity.</h3>

  <p>
    From wedding cakes to elaborate birthday creations, I love
    bringing ideas to life, particularly when the end result is
    edible.
  </p>

  <div className="cake-photo-grid">
    {cakePhotos.map((photo) => (
      <figure key={photo.caption}>
        <button
          type="button"
          className="cake-photo-button"
          onClick={() => setSelectedPhoto(photo)}
          aria-label={`Enlarge ${photo.alt}`}
        >
          <img src={photo.image} alt={photo.alt} loading="lazy" />

          <span className="cake-expand-icon">
            <FiMaximize2 aria-hidden="true" />
          </span>
        </button>

        <figcaption>{photo.caption} ♡</figcaption>
      </figure>
    ))}
  </div>

  {/* INSTAGRAM LINK */}

  <div className="cake-instagram-wrapper">
    <a
      href="https://www.instagram.com/katmannandthecakes/"
      target="_blank"
      rel="noopener noreferrer"
      className="cake-instagram-link"
    >
      <FiInstagram aria-hidden="true" />
      Explore more of my cake creations
      <FiArrowUpRight aria-hidden="true" />
    </a>
  </div>
</article>

          {/* SPICE GIRLS */}

          <article className="interest-card interest-music">
            <FiMusic className="interest-icon" aria-hidden="true" />

            <h3>Spice up your life.</h3>

            <p>Lifelong Spice Girls fan. Girl power, always.</p>
          </article>

          {/* WEDDING */}

          <article className="interest-card interest-wedding">
            <FiHeart className="interest-icon" aria-hidden="true" />

            <h3>My next big adventure.</h3>

            <p>
              Getting married in July 2027! My most ambitious project yet,
              complete with colour-coded spreadsheets.
            </p>
          </article>
        </div>
      </div>

      {/* PHOTO LIGHTBOX */}

      {selectedPhoto && (
        <div
          className="cake-lightbox"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
        >
          <button
            type="button"
            className="cake-lightbox-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photograph"
            autoFocus
          >
            <FiX />
          </button>

          <button
            type="button"
            className="cake-lightbox-arrow cake-lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              changePhoto(-1);
            }}
            aria-label="Previous photograph"
          >
            <FiChevronLeft />
          </button>

          <button
            type="button"
            className="cake-lightbox-arrow cake-lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              changePhoto(1);
            }}
            aria-label="Next photograph"
          >
            <FiChevronRight />
          </button>

          <figure
            className="cake-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedPhoto.image} alt={selectedPhoto.alt} />

            <figcaption>{selectedPhoto.caption} ♡</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
