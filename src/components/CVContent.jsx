import { useEffect, useState } from "react";
import {
  FiArrowUp,
  FiChevronDown,
  FiArrowUpRight,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import "./CVContent.css";

const sections = [
  { id: "professional-profile", title: "Professional profile" },
  { id: "education", title: "Education & certifications" },
  { id: "experience", title: "Professional experience" },
  { id: "selected-projects", title: "Selected projects" },
  { id: "technical-capabilities", title: "Technical capabilities" },
  { id: "additional-interests", title: "Additional interests" },
];

function BackToTop() {
  return (
    <div className="cv-mobile-section-footer">
      <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
        <FiArrowUp aria-hidden="true" />
        Back to top
      </button>
    </div>
  );
}

export default function CVContent() {
  const [activeSection, setActiveSection] = useState("professional-profile");

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = sections[0].id;

      sections.forEach((section) => {
        const element = document.getElementById(section.id);

        if (element && element.getBoundingClientRect().top <= 160) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="cv-content-section">
      <div className="cv-content-inner">
        {/* CONTENTS MENU */}

        <aside className="cv-sidebar" id="cv-contents">
          <nav className="cv-contents" aria-label="CV contents">
            <p className="cv-contents-label">// CONTENTS</p>

            <button
              className="cv-mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="cv-contents-links"
            >
              Jump to section
              <FiChevronDown aria-hidden="true" />
            </button>

            <div
              id="cv-contents-links"
              className={`cv-contents-links ${menuOpen ? "is-open" : ""}`}
            >
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={activeSection === section.id ? "active" : ""}
                  aria-current={
                    activeSection === section.id ? "location" : undefined
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {section.title}
                </a>
              ))}

              <button
                className="cv-back-to-top"
                onClick={() => window.scrollTo({ top: 0 })}
              >
                <FiArrowUp aria-hidden="true" />
                Back to top
              </button>
            </div>
          </nav>
        </aside>

        {/* CV SECTIONS */}

        <div className="cv-main">
          <section className="cv-section-card" id="professional-profile">
            <p className="cv-section-label">// 01 - INTRODUCTION</p>

            <h2>
              Professional profile<span>.</span>
            </h2>

            <p>
              Frontend Developer with practical full-stack development
              experience, a creative approach to problem-solving and formal
              training in UI/UX Design. Skilled in developing responsive
              websites and digital applications using React, JavaScript, Node.js
              and databases.
            </p>

            <p>
              Bringing nine years supporting survivors of domestic abuse at
              Women's Aid and a wider career working with a range of service
              users in the charity sector, I combine technical expertise with a
              deep understanding of people, communication and user needs.
              Passionate about creating intuitive, inclusive digital experiences
              with meaningful impact.
            </p>
            <BackToTop />
          </section>

          <section className="cv-section-card" id="education">
            <p className="cv-section-label">// 02 - QUALIFICATIONS</p>

            <h2>
              Education & certifications<span>.</span>
            </h2>

            <ul className="cv-education-list">
              <li className="cv-education-item">
                <h3>Fundamentals of UI/UX Design Professional Certificate</h3>

                <p className="cv-education-institution">Microsoft · 2026</p>

                <p className="cv-education-description">
                  Human-Centred Design, Figma, Fluent 2 Design System, UX and
                  interface design.
                </p>

                <div className="cv-project-links">
                  <a
                    href="https://www.coursera.org/account/accomplishments/verify/74B60WYFMU5I"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View results & certificate
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="cv-education-item">
                <h3>Full Stack Web Development Bootcamp</h3>

                <p className="cv-education-institution">
                  Imperial College London / HyperionDev · 2026
                </p>

                <p className="cv-education-achievement">
                  100% average grade · Ranked 1st in cohort
                </p>

                <p className="cv-education-description">
                  React, JavaScript, Node.js, Express.js, MongoDB, APIs and
                  full-stack application development.
                </p>

                <div className="cv-project-links">
                  <a
                    href="https://www.hyperiondev.com/portfolio/KM26050020666/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View results & certificate
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="cv-education-item">
                <h3>MSc Social Work</h3>

                <p className="cv-education-institution">
                  University of Bristol · 2012
                </p>
              </li>

              <li className="cv-education-item">
                <h3>BA (Hons) Music</h3>

                <p className="cv-education-institution">
                  Bath Spa University · 2008
                </p>
              </li>
            </ul>
            <BackToTop />
          </section>

          <section className="cv-section-card" id="experience">
            <p className="cv-section-label">// 03 - CAREER</p>
            <h2>
              Professional experience<span>.</span>
            </h2>
            <div className="cv-experience-list">
              {/* BATH & WEST COMMUNITY ENERGY */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>Bath & West Community Energy</h3>
                  <span className="cv-experience-date">Mar 2026-Present</span>
                </div>

                <p className="cv-job-title">
                  Customer Service & IT Coordinator
                </p>

                <ul className="cv-responsibilities">
                  <li>
                    Designed and developed an Energy Champions application using
                    React and Supabase to support community engagement and data
                    collection.
                  </li>

                  <li>
                    Built responsive interfaces and implemented authentication,
                    data management and CSV export functionality.
                  </li>

                  <li>
                    Worked with colleagues to understand requirements, gather
                    feedback and improve digital workflows and usability.
                  </li>

                  <li>
                    Acted as the key liaison between external developers and
                    internal teams during CRM implementation, translating
                    organisational needs into technical requirements and
                    coordinating testing and feedback.
                  </li>

                  <li>Updated website content using Squarespace.</li>
                </ul>
              </article>

              {/* CANCER RESEARCH UK */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>Cancer Research UK</h3>
                  <span className="cv-experience-date">Sep 2025-Feb 2026</span>
                </div>

                <p className="cv-job-title">
                  Sports Executive (maternity cover)
                </p>

                <ul className="cv-responsibilities">
                  <li>
                    Managed event and supporter information across CRM and
                    registration platforms; maintained reporting spreadsheets
                    and updated website content using Contentful.
                  </li>

                  <li>
                    Collaborated across teams to improve the accuracy and
                    clarity of digital communications and event information.
                  </li>
                </ul>
              </article>

              {/* JESSIE MAY TRUST */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>Jessie May Trust</h3>
                  <span className="cv-experience-date">May-Sep 2025</span>
                </div>

                <p className="cv-job-title">
                  Community Engagement Fundraising Officer (maternity cover)
                </p>

                <ul className="cv-responsibilities">
                  <li>
                    Updated website content in WordPress, produced digital
                    promotional materials and managed supporter information and
                    communications.
                  </li>
                </ul>
              </article>

              {/* WOMEN'S AID */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>Women's Aid Federation of England</h3>
                  <span className="cv-experience-date">Feb 2016-Mar 2025</span>
                </div>

                <p className="cv-job-title">
                  Support Worker · Administrative Assistant · Senior Support
                  Worker
                </p>

                <ul className="cv-responsibilities">
                  <li>
                    Led a team delivering national digital support services to
                    survivors of domestic abuse, including live chat, email and
                    an online survivor forum.
                  </li>

                  <li>
                    Used a person-centred approach to understand diverse needs,
                    resolve complex issues and communicate clearly and
                    sensitively.
                  </li>

                  <li>
                    Improved service procedures, supported staff training and
                    collaborated with research, policy and operational teams.
                  </li>

                  <li>
                    Maintained high-quality information across digital systems,
                    including Routes to Support and CRM records.
                  </li>
                </ul>
              </article>

              {/* EARLIER CAREER */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>Earlier career</h3>
                  <span className="cv-experience-date">2004-2016</span>
                </div>

                <p>
                  Roles in statutory adoption, SEN support and charities
                  supporting people with brain injuries and learning
                  disabilities. Details can be provided upon request.
                </p>
              </article>
            </div>
            <BackToTop />
          </section>

          <section className="cv-section-card" id="selected-projects">
            <p className="cv-section-label">// 04 - PORTFOLIO</p>

            <h2>
              Selected projects<span>.</span>
            </h2>

            <div className="cv-project-list">
              {/* ENERGY CHAMPIONS */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>Energy Champions Application</h3>
                  <span className="cv-experience-date">
                    Professional project
                  </span>
                </div>

                <p className="cv-project-technologies">
                  React · JavaScript · Supabase · Authentication · PWA
                </p>

                <p>
                  Independently identified an opportunity to improve volunteer
                  data collection and developed a mobile-first application to
                  address user needs and reduce administrative barriers.
                </p>

                <p>
                  Features include an interactive dashboard, tailored user
                  views, authenticated access, GDPR-conscious data handling and
                  CSV export.
                </p>

                <div className="cv-project-links">
                  <Link to="/projects/energy-champions">
                    View case study <FiArrowUpRight />
                  </Link>
                </div>
              </article>

              {/* KIDDLE CARPENTRY */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>Kiddle Carpentry & Roofing</h3>
                  <span className="cv-experience-date">Client project</span>
                </div>

                <p className="cv-project-technologies">
                  React · HTML · CSS · Responsive Design
                </p>

                <p>
                  Designed and developed a responsive business website,
                  presenting services clearly and making customer enquiries
                  simple. Integrated Web3Forms and deployed the website through
                  Cloudflare.
                </p>

                <div className="cv-project-links">
                  <Link to="/projects/kiddle-carpentry">
                    View case study <FiArrowUpRight />
                  </Link>

                  <a
                    href="https://kiddle-carpentry.pages.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live website <FiArrowUpRight />
                  </a>
                </div>
              </article>

              {/* MYS BEAUTY */}

              <article className="cv-experience-item">
                <div className="cv-experience-header">
                  <h3>MYS Beauty</h3>
                  <span className="cv-experience-date">
                    Design-to-development case study
                  </span>
                </div>

                <p className="cv-project-technologies">
                  Figma · Human-Centred Design · React · UI/UX
                </p>

                <p>
                  A user-centred website project exploring the journey from
                  initial UX research and interface design in Figma to
                  responsive React development, with an emphasis on usability
                  and appointment bookings.
                </p>

                <div className="cv-project-links">
                  <Link to="/projects/mys-beauty">
                    View case study <FiArrowUpRight />
                  </Link>

                  <span className="cv-project-coming-soon">
                    Website coming soon
                  </span>
                </div>
              </article>
            </div>

            <div className="cv-projects-footer">
              <Link to="/projects" className="cv-all-projects">
                Explore all projects <FiArrowRight />
              </Link>
            </div>
            <BackToTop />
          </section>

          <section className="cv-section-card" id="technical-capabilities">
            <p className="cv-section-label">// 05 - SKILLS</p>

            <h2>
              Technical capabilities<span>.</span>
            </h2>

            <div className="cv-skills-grid">
              {/* FRONTEND */}

              <div className="cv-skill-category">
                <h3>Frontend</h3>
                <p>
                  React, JavaScript, HTML, CSS, responsive design, React Router
                </p>
              </div>

              {/* BACKEND & DATABASES */}

              <div className="cv-skill-category">
                <h3>Backend & databases</h3>
                <p>
                  Node.js, Express.js, MongoDB, Mongoose, Supabase, REST APIs,
                  authentication
                </p>
              </div>

              {/* UI/UX DESIGN */}

              <div className="cv-skill-category">
                <h3>UI/UX design</h3>
                <p>
                  Figma, Microsoft Fluent 2, Human-Centred Design, wireframing,
                  prototyping, interface design, accessibility fundamentals
                </p>
              </div>

              <div className="cv-skill-category">
                <h3>Tools & workflow</h3>
                <p>Git, GitHub, VS Code, testing, debugging</p>
              </div>

              <div className="cv-skill-category">
                <h3>Website management & deployment</h3>
                <p>
                  Cloudflare Pages, Vercel, custom domain configuration, DNS
                  configuration, WordPress, Contentful, Squarespace
                </p>
              </div>

              <div className="cv-skill-category">
                <h3>SEO & analytics</h3>
                <p>
                  SEO fundamentals, Google Search Console, Google Analytics
                  (GA4)
                </p>
              </div>
            </div>
            <BackToTop />
          </section>

          <section className="cv-section-card" id="additional-interests">
            <p className="cv-section-label">// 06 - BEYOND TECH</p>

            <h2>
              Additional interests<span>.</span>
            </h2>

            <p>
              Completed all six World Marathon Majors, raising funds for
              charity. Enthusiastic cake maker with a creative cake-design
              portfolio, showcasing my work on Instagram at{" "}
              <a
                href="https://www.instagram.com/katmannandthecakes/"
                target="_blank"
                rel="noopener noreferrer"
                className="cv-interest-link"
              >
                @katmannandthecakes
              </a>
              .
            </p>

            <div className="cv-project-links">
              <Link to="/about">
                More about me <FiArrowRight />
              </Link>
            </div>
            <BackToTop />
          </section>
        </div>
      </div>
    </section>
  );
}
