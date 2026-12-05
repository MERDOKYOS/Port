import { useEffect, useState } from "react";
import hero from "../../assets/images/merde.png";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="portfolio-home">
      <header className="site-header">
        <a className="brand" href="#hero" aria-label="Merdokyos Semeneh, home">
          <span className="brand-mark">MS</span>
        </a>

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
          <a className="nav-link is-current" href="#hero" onClick={closeMenu}>
            Home
          </a>
          <a className="nav-link" href="#about" onClick={closeMenu}>
            About
          </a>
          <a className="nav-link" href="#project" onClick={closeMenu}>
            Projects
          </a>
          <a className="nav-link" href="#project" onClick={closeMenu}>
            Services
          </a>
          <a className="nav-link" href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>
      </header>

      <main>
        <section
          className="hero-section"
          id="hero"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              MERDEFOLIO
            </p>
            <h1 id="hero-title">
              Thoughtful design.
              <br />
              <span>Reliable code.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m <strong>Merdokyos Semeneh</strong>, a software developer
              interested in web development and design. I create responsive,
              user-friendly websites that bring ideas to life.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#project">
                Explore my work
                <span className="button-arrow" aria-hidden="true" />
              </a>
              <a
                className="button button-secondary"
                href="/Merdokyos-Semeneh-CV.pdf"
                download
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
  );
};

export default Home;
