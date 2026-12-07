import { useEffect, useRef, useState } from "react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#project" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "Telegram",
    href: "https://t.me/MERDOKYOS_S",
    icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/telegram.svg",
  },
  {
    label: "GitHub",
    href: "https://github.com/MERDOKYOS/",
    icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/github.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/merdokyos-sm-b76a8a341/",
    icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/linkedin.svg",
  },
];

const Footer = () => {
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const year = new Date().getFullYear();

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      className={`site-footer${isVisible ? " is-visible" : ""}`}
      ref={footerRef}
    >
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-intro">
            <a className="footer-brand" href="#hero" aria-label="Back to home">
              <span className="footer-brand-mark">MS</span>
              <span>MERDEFOLIO</span>
            </a>
            <p>
              Software development student exploring web development and
              practical AI.
            </p>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <h2>Explore</h2>
            {footerLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-social">
            <h2>Connect</h2>
            <p>Find me on these platforms.</p>
            <div className="footer-social-links">
              {socialLinks.map((social) => (
                <a
                  aria-label={social.label}
                  href={social.href}
                  key={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={social.icon} alt="" loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} Merdokyos Semeneh
            <span className="footer-bottom-note">Made with care.</span>
          </p>
          <a className="footer-back-to-top" href="#hero">
            Back to top
            <span aria-hidden="true">^</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

