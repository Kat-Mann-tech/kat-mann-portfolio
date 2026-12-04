import { useState } from "react";
import { FiArrowRight, FiMaximize2 } from "react-icons/fi";
import ScreenshotLightbox from "./ScreenshotLightbox";

import originalLogo from "../assets/projects/kiddle-carpentry/logo-original.webp";
import refinedLogo from "../assets/projects/kiddle-carpentry/logo-refined.png";

import "./KiddleCarpentryBrand.css";

function KiddleCarpentryBrand() {
  const [selectedImage, setSelectedImage] = useState(null);
  const logoImages = [
    {
      image: originalLogo,
      caption: "Original Kiddle Carpentry and Roofing logo",
    },
    {
      image: refinedLogo,
      caption: "Refined Kiddle Carpentry and Roofing digital identity",
    },
  ];
  const colours = [
    { name: "Forest green", hex: "#172a22" },
    { name: "Warm cream", hex: "#f2ebdd" },
    { name: "Natural sand", hex: "#c8b99b" },
    { name: "Warm amber", hex: "#e78a25" },
    { name: "Charcoal", hex: "#343536" },
    { name: "White", hex: "#ffffff" },
  ];

  return (
    <section className="kc-brand">
      <div className="kc-brand-inner">
        <p className="kc-section-label">// VISUAL IDENTITY</p>

        <h2>
          Evolving an existing identity<span>.</span>
        </h2>

        <p className="kc-brand-intro">
          Rather than starting from scratch, I used the existing logo as the
          foundation for a cohesive digital brand, retaining its recognisable
          roof symbol whilst refining the colour palette, typography and visual
          hierarchy.
        </p>

        {/* LOGO COMPARISON */}

        <div className="kc-logo-comparison">
          <div className="kc-logo-item">
            <p className="kc-brand-label">BEFORE - ORIGINAL IDENTITY</p>

            <button
              type="button"
              className="kc-logo-display kc-logo-original kc-logo-button"
              onClick={() => setSelectedImage(logoImages[0])}
              aria-label="Enlarge original logo"
            >
              <img
                src={originalLogo}
                alt="Original Kiddle Carpentry and Roofing logo"
                loading="lazy"
              />

              <span className="kc-expand-icon">
                <FiMaximize2 aria-hidden="true" />
              </span>
            </button>

            <p>
              Established logo with a recognisable roof symbol, bright orange
              accent and textured black background.
            </p>
          </div>

          <div className="kc-brand-arrow">
            <FiArrowRight aria-hidden="true" />
          </div>

          <div className="kc-logo-item">
            <p className="kc-brand-label">AFTER - REFINED IDENTITY</p>

            <button
              type="button"
              className="kc-logo-display kc-logo-refined kc-logo-button"
              onClick={() => setSelectedImage(logoImages[1])}
              aria-label="Enlarge refined logo"
            >
              <img
                src={refinedLogo}
                alt="Refined Kiddle Carpentry and Roofing digital identity"
                loading="lazy"
              />

              <span className="kc-expand-icon">
                <FiMaximize2 aria-hidden="true" />
              </span>
            </button>

            <p>
              A more cohesive identity combining the original symbol with forest
              green, warm neutrals and traditional serif typography.
            </p>
          </div>
        </div>

        {/* COLOUR PALETTE */}

        <div className="kc-palette-card">
          <h3>Inspired by natural materials.</h3>

          <p>
            An earthy colour palette inspired by timber, natural materials and
            traditional craftsmanship. The warmer tones create a welcoming feel,
            reflecting the personality of an independent local business.
          </p>

          <div className="kc-palette-grid">
            {colours.map((colour) => (
              <div className="kc-colour-item" key={colour.hex}>
                <div
                  className="kc-colour-swatch"
                  style={{ backgroundColor: colour.hex }}
                />

                <strong>{colour.name}</strong>
                <span>{colour.hex}</span>
              </div>
            ))}
          </div>
        </div>

        {/* TYPOGRAPHY */}

        <div className="kc-typography-grid">
          <div className="kc-type-card kc-type-serif">
            <p className="kc-type-label">GEORGIA - HEADINGS</p>

            <div className="kc-type-sample">Aa Bb Cc</div>

            <h3>Quality craftsmanship.</h3>

            <p>
              Classic serif typography chosen to communicate experience,
              tradition and character.
            </p>
          </div>

          <div className="kc-type-card kc-type-sans">
            <p className="kc-type-label">ARIAL - BODY TEXT</p>

            <div className="kc-type-sample">Aa Bb Cc</div>

            <h3>Experienced. Reliable. Local.</h3>

            <p>
              Clean, familiar sans-serif typography chosen for readability and
              clarity throughout the website.
            </p>
          </div>
        </div>
      </div>
      <ScreenshotLightbox
        selectedImage={selectedImage}
        onClose={() => setSelectedImage(null)}
        images={logoImages}
        onImageChange={setSelectedImage}
      />
    </section>
  );
}

export default KiddleCarpentryBrand;
