import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiChevronDown,
  FiGrid,
} from "react-icons/fi";

import Logo from "./Logo";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  const projectsRef = useRef(null);
  const projectsToggleRef = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setProjectsOpen(false);
  };

  // Close dropdown when clicking outside or pressing Escape

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        projectsRef.current &&
        !projectsRef.current.contains(event.target)
      ) {
        setProjectsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape" && projectsOpen) {
        setProjectsOpen(false);
        projectsToggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
      document.removeEventListener("keydown", handleEscape);
    };
  }, [projectsOpen]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">

        {/* LOGO */}

        <Logo onClick={closeMenu} />

        {/* MOBILE MENU BUTTON */}

        <button
          className="menu-toggle"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setProjectsOpen(false);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* NAVIGATION LINKS */}

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          {/* PROJECTS DROPDOWN */}

          <div
            className="nav-projects"
            ref={projectsRef}
            onMouseEnter={() => {
              if (
                window.matchMedia(
                  "(min-width: 769px) and (hover: hover)"
                ).matches
              ) {
                setProjectsOpen(true);
              }
            }}
            onMouseLeave={() => {
              if (
                window.matchMedia(
                  "(min-width: 769px) and (hover: hover)"
                ).matches &&
                !projectsRef.current?.contains(
                  document.activeElement
                )
              ) {
                setProjectsOpen(false);
              }
            }}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(event.relatedTarget)
              ) {
                setProjectsOpen(false);
              }
            }}
          >
            <div className="nav-projects-trigger">
              <NavLink
                to="/projects"
                onClick={closeMenu}
              >
                Projects
              </NavLink>

              <button
                ref={projectsToggleRef}
                className={`projects-toggle ${
                  projectsOpen ? "expanded" : ""
                }`}
                onClick={() => setProjectsOpen(!projectsOpen)}
                aria-label="Toggle projects submenu"
                aria-expanded={projectsOpen}
                aria-controls="projects-dropdown"
              >
                <FiChevronDown aria-hidden="true" />
              </button>
            </div>

            <div
              id="projects-dropdown"
              className={`projects-dropdown ${
                projectsOpen ? "dropdown-open" : ""
              }`}
            >
              <div className="projects-dropdown-inner">

                <NavLink
                  to="/projects"
                  end
                  className="dropdown-all-projects"
                  onClick={closeMenu}
                >
                  <FiGrid aria-hidden="true" />
                  All projects
                </NavLink>

                <div className="dropdown-divider" />

                <NavLink
                  to="/projects/energy-champions"
                  className="dropdown-project"
                  onClick={closeMenu}
                >
                  <span className="dropdown-project-label">
                    01 - WEB APPLICATION
                  </span>
                  <span>Energy Champions</span>
                </NavLink>

                <NavLink
                  to="/projects/kiddle-carpentry"
                  className="dropdown-project"
                  onClick={closeMenu}
                >
                  <span className="dropdown-project-label">
                    02 - BUSINESS WEBSITE
                  </span>
                  <span>Kiddle Carpentry & Roofing</span>
                </NavLink>

                <NavLink
                  to="/projects/mys-beauty"
                  className="dropdown-project"
                  onClick={closeMenu}
                >
                  <span className="dropdown-project-label">
                    03 - UI/UX DESIGN
                  </span>
                  <span>MYS Beauty</span>
                </NavLink>

              </div>
            </div>
          </div>

          <NavLink to="/cv" onClick={closeMenu}>
            CV
          </NavLink>

          <NavLink
            to="/contact"
            className="nav-contact"
            onClick={closeMenu}
          >
            Contact <FiArrowUpRight />
          </NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;