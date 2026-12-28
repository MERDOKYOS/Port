import { useEffect, useState } from "react";
import hero from "../../assets/images/merde.png";
import cv from "../../assets/Merdokyos CV.pdf";

const navigationLinks = [
  { label: "Home", sectionId: "hero" },
  { label: "About", sectionId: "about" },
  { label: "Projects", sectionId: "project" },
  { label: "Services", sectionId: "services" },
  { label: "Contact", sectionId: "contact" },
];

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isLightMode, setIsLightMode] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = isLightMode ? "light" : "dark";
  }, [isLightMode]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const sections = navigationLinks
      .map(({ sectionId }) => document.getElementById(sectionId))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        const currentSection = visibleSections[0];

        if (currentSection) {
          setActiveSection(currentSection.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    closeMenu();
  };

  return (
    <>
      <header className="site-header">
        <div className="header-brand-group">
          <a
            className="brand"
            href="#hero"
            aria-label="Merdokyos Semeneh, home"
          >
            <span className="brand-mark">MS</span>
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${isLightMode ? "dark" : "light"} mode`}
            aria-pressed={isLightMode}
            onClick={() => setIsLightMode((lightMode) => !lightMode)}
          >
            {isLightMode ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.2 15.4A8.3 8.3 0 0 1 8.6 3.8 8.4 8.4 0 1 0 20.2 15.4Z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            )}
          </button>
        </div>

        <button
          className={`menu-toggle${isMenuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`site-nav${isMenuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigationLinks.map(({ label, sectionId }) => (
            <a
              className={`nav-link${activeSection === sectionId ? " is-current" : ""}`}
              href={`#${sectionId}`}
              key={sectionId}
              aria-current={
                activeSection === sectionId ? "location" : undefined
              }
              onClick={() => handleNavigation(sectionId)}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <div className="portfolio-home">
        <main>
          <section
            className="hero-section"
            id="hero"
            aria-labelledby="hero-title"
          >
            <div className="hero-copy">
              <p className="eyebrow">MERDEFOLIO</p>
              <h1 id="hero-title">
                Thoughtful solutions.
                <br />
                <span>Reliable code.</span>
              </h1>
              <p className="hero-intro">
                I&apos;m <strong>Merdokyos Semeneh</strong>, a software
                developer interested in web development and design. I create
                responsive, user-friendly websites that bring ideas to life.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#project">
                  Explore my work
                  <span className="button-arrow" aria-hidden="true" />
                </a>
                <a
                  className="button button-secondary"
                  href={cv}
                  download="Merdokyos-Semeneh-CV.pdf"
                >
                  Download CV
                  <span className="download-icon" aria-hidden="true" />
                </a>
              </div>
              <a className="contact-link" href="#contact">
                Have a project in mind? <span>Let&apos;s talk</span>
              </a>
            </div>

            <div className="hero-visual">
              <div className="portrait-frame">
                <img
                  className="hero-portrait"
                  src={hero}
                  alt="Portrait of Merdokyos Semeneh"
                />
              </div>
              <div className="portrait-caption">
                <span className="caption-dot" aria-hidden="true" />
                <span>Web development &amp; design</span>
              </div>
              <span
                className="visual-accent visual-accent-top"
                aria-hidden="true"
              />
              <span
                className="visual-accent visual-accent-bottom"
                aria-hidden="true"
              />
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Home;
