import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { FiMonitor, FiCode, FiArrowRight, FiCheckCircle } from "react-icons/fi";

import "./AboutCareer.css";

export default function AboutCareer() {
  const codeCardRef = useRef(null);
  const [typedLength, setTypedLength] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const codeLines = [
    [
      { text: "const", className: "career-code-pink" },
      { text: " nextChapter = {" },
    ],
    [
      { text: "passion: " },
      { text: '"Technology"', highlighted: true },
      { text: "," },
    ],
    [
      { text: "approach: " },
      { text: '"People first"', highlighted: true },
      { text: "," },
    ],
    [
      { text: "purpose: " },
      { text: '"Positive impact"', highlighted: true },
    ],
    [{ text: "};" }],
    [{ text: "// A career in development." }],
  ];

  const totalLength = codeLines
    .flat()
    .reduce((total, part) => total + part.text.length, 0);

  // Detect when the card becomes visible

  useEffect(() => {
    const card = codeCardRef.current;

    if (!card) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTypedLength(totalLength);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, [totalLength]);

  // Start typing

  useEffect(() => {
    if (!hasStarted || typedLength >= totalLength) return;

    const timer = setTimeout(() => {
      setTypedLength((previous) => previous + 1);
    }, 55);

    return () => clearTimeout(timer);
  }, [hasStarted, typedLength, totalLength]);

  // Render the code with its original syntax colours and cursor

const renderCodeLine = (line) => {
  const lineIndex = codeLines.indexOf(line);

  const lineStart = codeLines
    .slice(0, lineIndex)
    .flat()
    .reduce((total, part) => total + part.text.length, 0);

  const lineLength = line.reduce(
    (total, part) => total + part.text.length,
    0
  );

  const showCursor =
    (typedLength >= lineStart &&
      typedLength < lineStart + lineLength) ||
    (lineIndex === codeLines.length - 1 &&
      typedLength >= totalLength);

  let offset = lineStart;

  const visibleParts = line.map((part, index) => {
    const visibleText = part.text.slice(
      0,
      Math.max(0, typedLength - offset)
    );

    offset += part.text.length;

    if (part.className || part.highlighted) {
      return (
        <span key={index} className={part.className}>
          {visibleText}
        </span>
      );
    }

    return visibleText;
  });

  return (
    <>
      {visibleParts}

      {showCursor && (
        <span
          className="career-code-cursor"
          aria-hidden="true"
        />
      )}
    </>
  );
};

  return (
    <section className="about-career-section" id="career-journey">
      <div className="about-career-inner">
        <div className="career-heading">
          <p className="career-label">// THE JOURNEY CONTINUES</p>

          <h2>
            My transition into tech<span>.</span>
          </h2>

          <p>A new direction, with the same sense of purpose.</p>
        </div>

        <div className="career-timeline">
          {/* CHAPTER 04 */}

          <article className="career-chapter">
            <span className="career-number">04</span>

            <div className="career-story">
              <p className="career-chapter-label">DISCOVERING DIGITAL</p>

              <h3>Discovering my digital side.</h3>

              <p>
                Following nine years at Women's Aid, I decided to explore new
                opportunities in the charity sector, moving into community
                fundraising at Jessie May children's hospice charity.
              </p>

              <p>
                Alongside fundraising, I discovered how much I enjoyed creating
                digital content, designing materials in Canva and updating the
                website using WordPress.
              </p>

              <p>
                My next role at Cancer Research UK involved managing
                relationships and partnerships within sporting events. Joining
                during a website migration, I became a go-to person within the
                team for Contentful updates and supporting colleagues with the
                new system.
              </p>

              <p>
                I found myself increasingly drawn to the digital aspects of my
                roles and wanted to understand more about how websites were
                actually built.
              </p>
            </div>

            <div className="career-digital-card">
              <FiMonitor className="career-card-icon" aria-hidden="true" />

              <h3>Where creativity met technology.</h3>

              <div className="career-skill-list">
                <span>
                  <FiCheckCircle /> WordPress
                </span>

                <span>
                  <FiCheckCircle /> Canva
                </span>

                <span>
                  <FiCheckCircle /> Contentful
                </span>

                <span>
                  <FiCheckCircle /> Digital content management
                </span>
              </div>

              <p className="career-handwritten">Discovering a new passion ♡</p>
            </div>
          </article>

          {/* CHAPTER 05 */}

          <article className="career-chapter career-chapter-reverse">
            <span className="career-number">05</span>

            <div className="career-story">
              <p className="career-chapter-label">A NEW DIRECTION</p>

              <h3>Turning curiosity into a career.</h3>

              <p>
                Joining Bath & West Community Energy gave me the opportunity to
                combine my interest in technology with meaningful work,
                supporting renewable energy projects and the local community.
              </p>

              <p>
                Alongside working full-time, I completed a web development
                course through Imperial College London, and the Microsoft UX/UI
                Design course, developing practical skills in Figma and
                full-stack development.
              </p>

              <p>
                I've since been putting those skills into practice, developing
                an application to support community energy volunteers, improving
                internal systems and creating websites for friends and family.
              </p>
            </div>

            <div className="career-code-card" ref={codeCardRef}>
              <div className="career-code-header">
                <div className="career-code-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span>careerJourney.js</span>
              </div>

              <div className="career-code-body">
                <FiCode className="career-card-icon" aria-hidden="true" />

                <p>
                  {renderCodeLine(codeLines[0])}
                  {"\u00A0"}
                </p>

                <p className="career-code-indent">
                  {renderCodeLine(codeLines[1])}
                  {"\u00A0"}
                </p>

                <p className="career-code-indent">
                  {renderCodeLine(codeLines[2])}
                  {"\u00A0"}
                </p>

                <p className="career-code-indent">
                  {renderCodeLine(codeLines[3])}
                  {"\u00A0"}
                </p>

                <p>
                  {renderCodeLine(codeLines[4])}
                  {"\u00A0"}
                </p>

                <div className="career-code-comment">
                  {renderCodeLine(codeLines[5])}
                  {"\u00A0"}
                </div>
              </div>
            </div>
          </article>

          {/* CHAPTER 06 */}

          <article className="career-chapter career-final-chapter">
            <span className="career-number">06</span>

            <div className="career-next-card">
              <p className="career-chapter-label">LOOKING AHEAD</p>

              <h3>The next chapter.</h3>

              <p>
                My career may have taken a slightly unconventional route, but
                the things that motivate me haven't changed: helping others,
                solving problems and making a positive difference.
              </p>

              <p>
                I'm now looking to bring together my experience of working with
                people, my creativity and my technical skills to build
                thoughtful, accessible digital experiences that have a
                meaningful impact.
              </p>

              <Link to="/projects" className="career-project-link">
                Explore my projects
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
