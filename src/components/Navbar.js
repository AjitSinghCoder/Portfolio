import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiGithub, FiLinkedin, FiPhone, FiSun, FiMoon } from "react-icons/fi";
import { ABOUT_DATA } from "../config/data";
import { useTheme } from "../context/ThemeContext";

const NAV_LINKS = [
  { label: "Home", to: "#home" },
  { label: "About", to: "#about" },
  { label: "Experience", to: "#experience" },
  { label: "Projects", to: "#project" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      // Determine active section
      const sections = ["home", "about", "experience", "project"];
      let current = "home";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Initial check
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname, activeSection]);

  // If we are on the /resume page, normal links won't work, so we redirect to /#section
  const isResumePage = pathname === "/resume";

  return (
    <nav className={`nav-root ${scrolled ? "scrolled" : ""}`} role="navigation" aria-label="Main navigation">
      <div className="nav-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          ajitkrsingh841@gmail.com
        </Link>

        {/* Desktop & mobile menu links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map(({ label, to }) => (
            <li key={to} className="nav-link-item">
              {isResumePage ? (
                <Link to={`/${to}`} onClick={() => setMenuOpen(false)}>{label}</Link>
              ) : (
                <a
                  href={to}
                  className={activeSection === to.replace("#", "") ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(to.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
                    setMenuOpen(false);
                  }}
                >
                  {label}
                </a>
              )}
            </li>
          ))}

          {/* Social Icons */}
          <li className="nav-socials">
            <a href="https://github.com/AjitSinghCoder" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/ajitsingh841/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={20} />
            </a>
            <a href={`tel:${ABOUT_DATA.phone.replace(/\s+/g, '')}`} aria-label="Phone">
              <FiPhone size={20} />
            </a>
          </li>

          {/* Theme Toggle Button */}
          <li className="nav-theme-item">
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
          </li>

          <li className="nav-cta-item">
            <Link to="/resume" className="nav-cta" onClick={() => setMenuOpen(false)}>
              Resume
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
