import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "./AboutPreview.css";
import { useEffect, useRef, useState } from "react";

function AboutPreview() {
  const editorRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  const codeText = "const passion = code + people;";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    if (editorRef.current) {
      observer.observe(editorRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCharacters(codeText.length);
      return;
    }

    const timer = setInterval(() => {
      setVisibleCharacters((previous) =>
        Math.min(previous + 1, codeText.length),
      );
    }, 65);

    return () => clearInterval(timer);
  }, [hasStarted, codeText.length]);

  const codeParts = [
    { text: "const", className: "about-code-keyword" },
    { text: " passion = ", className: "" },
    { text: "code", className: "about-code-variable" },
    { text: " + ", className: "" },
    { text: "people", className: "about-code-keyword" },
    { text: ";", className: "" },
  ];
  return (
    <section className="about-preview">
      <div className="about-preview-inner">
        <div className="about-preview-content">
          <p className="about-preview-label">// THE PERSON BEHIND THE CODE</p>

          <h2>
            A career shaped by people<span>.</span>
          </h2>

          <p className="about-preview-text">
            My journey into tech hasn't been a traditional one. With a
            background in the charity sector, I've spent years understanding
            people, solving problems and making a difference.
          </p>

          <p className="about-preview-text">
            Now, I'm bringing that same people-first approach to the world of
            digital design and development.
          </p>

          <Link to="/about" className="about-preview-button">
            Get to know me
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="about-bento">
          <div className="about-code-editor" ref={editorRef}>
            <div className="about-code-header">
              <div className="about-code-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="about-code-filename">aboutMe.js</span>
            </div>

            <div className="about-code-body">
              <code>
                <span className="sr-only">{codeText}</span>
                <span aria-hidden="true">
                  {codeParts.map((part, index) => {
                    const start = codeParts
                      .slice(0, index)
                      .reduce((total, item) => total + item.text.length, 0);

                    return (
                      <span key={index} className={part.className}>
                        {part.text.slice(
                          0,
                          Math.max(0, visibleCharacters - start),
                        )}
                      </span>
                    );
                  })}

                  {hasStarted && (
                    <span className="about-typing-cursor" aria-hidden="true" />
                  )}
                </span>
              </code>
            </div>
          </div>

          <div className="about-stat about-stat-white">
            <span className="about-stat-number">9</span>
            <p>Years at Women's Aid</p>
          </div>

          <div className="about-stat about-stat-pink">
            <span className="about-stat-number">8</span>
            <p>Marathons completed</p>
          </div>

          <div className="about-stat about-stat-blue">
            <span className="about-stat-number">18+</span>
            <p>
              Years in the charity sector, supporting people from all walks of
              life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
