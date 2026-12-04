import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiMapPin } from "react-icons/fi";
import "./ContactHero.css";

function ContactHero() {
  const codeCardRef = useRef(null);
  const [typedLength, setTypedLength] = useState(0);

  const codeLines = [
    [
      { text: "const", className: "contact-code-keyword" },
      { text: " opportunities = [" },
    ],
    [
      { text: '  "Creative projects",', className: "contact-code-string" },
    ],
    [
      { text: '  "New challenges",', className: "contact-code-string" },
    ],
    [
      { text: '  "Meaningful connections"', className: "contact-code-string" },
    ],
    [{ text: "];" }],
    [{ text: "" }],
    [
      { text: "letsConnect();", className: "contact-code-function" },
    ],
  ];

  const totalLength = codeLines
    .flat()
    .reduce((total, token) => total + token.text.length, 0);

  useEffect(() => {
    let interval;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTypedLength(totalLength);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();

          let currentLength = 0;

          interval = setInterval(() => {
            currentLength += 1;
            setTypedLength(currentLength);

            if (currentLength >= totalLength) {
              clearInterval(interval);
            }
          }, 55);
        }
      },
      { threshold: 0.4 }
    );

    if (codeCardRef.current) {
      observer.observe(codeCardRef.current);
    }

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [totalLength]);

  let remaining = typedLength;

  return (
    <section className="contact-hero">
      <div className="contact-hero-inner">

        {/* HERO CONTENT */}

        <div className="contact-hero-content">
          <p className="contact-hero-label">
            // SAY HELLO
          </p>

          <h1>
            Let's make something{" "}
            <span>meaningful.</span>
          </h1>

          <p className="contact-hero-description">
            Whether you have a digital project in mind, 
            are interested in collaborating or simply want 
            to connect, I'd love to hear from you.
          </p>

          <a
            href="#contact-form"
            className="contact-hero-button"
          >
            Get in touch
            <FiArrowDown aria-hidden="true" />
          </a>
        </div>

        {/* CODE EDITOR */}

        <div className="contact-hero-visuals">
          <div
            className="contact-code-card"
            ref={codeCardRef}
          >
            <div className="contact-code-header">
              <div
                className="contact-code-dots"
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>

              <span>contact.js</span>
            </div>

            <div className="contact-code-body">
              {codeLines.map((line, lineIndex) => {
                const lineLength = line.reduce(
                  (total, token) => total + token.text.length,
                  0
                );

                const showCursor =
                  remaining >= 0 &&
                  remaining < lineLength;

                const visibleTokens = line.map(
                  (token, tokenIndex) => {
                    const visibleText = token.text.slice(
                      0,
                      Math.max(0, remaining)
                    );

                    remaining -= token.text.length;

                    return (
                      <span
                        key={tokenIndex}
                        className={token.className}
                      >
                        {visibleText}
                      </span>
                    );
                  }
                );

                return (
                  <div
                    className="contact-code-line"
                    key={lineIndex}
                  >
                    {visibleTokens}

                    {showCursor && (
                      <span className="contact-code-cursor" />
                    )}

                    {lineIndex === codeLines.length - 1 &&
                      typedLength >= totalLength && (
                        <span className="contact-code-cursor" />
                      )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="contact-hero-location">
            <FiMapPin aria-hidden="true" />
            <span>Based in Bristol, UK</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default ContactHero;