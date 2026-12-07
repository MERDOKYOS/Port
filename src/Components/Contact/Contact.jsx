import { useEffect, useRef, useState } from "react";
import { useForm } from "@formspree/react";
const contactDetails = [
  {
    label: "Call me",
    value: "+251900901325",
    href: "tel:+251900901325",
    marker: "TEL",
  },
  {
    label: "Email me",
    value: "surafelsm894@gmail.com",
    href: "mailto:surafelsm894@gmail.com?subject=Hello%20Merdokyos",
    marker: "MAIL",
  },
  {
    label: "Based in",
    value: "Bahirdar, Saint George, Poly",
    href: "https://maps.app.goo.gl/urEMgnKLo8v9vDk76",
    marker: "LOC",
  },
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

const Contact = () => {
  const [state, handleSubmit, reset] = useForm("xqpbkvdp");
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`contact-section${isVisible ? " is-visible" : ""}`}
      id="contact"
      aria-labelledby="contact-title"
      ref={sectionRef}
    >
      <div className="contact-shell">
        <header className="contact-heading">
          <p className="contact-eyebrow">
            <span aria-hidden="true" />
            Get in touch
          </p>
          <h2 id="contact-title">
            Let&apos;s start a <span>conversation.</span>
          </h2>
          <p>
            Have a question, an idea, or just want to say hello? I&apos;d be
            happy to hear from you.
          </p>
        </header>

        <div className="contact-layout">
          <div className="contact-form-panel">
            <div className="contact-panel-heading">
              <span className="contact-panel-index">01 / MESSAGE</span>
              <h3>Send me a note</h3>
              <p>Fill in the form and tell me what&apos;s on your mind.</p>
            </div>

            {state.succeeded ? (
              <div
                className="contact-form-feedback is-success"
                role="status"
                aria-live="polite"
              >
                <span className="contact-form-feedback-label">
                  Message received
                </span>
                <h3>Message sent successfully!</h3>
                <p>
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  className="contact-submit"
                  type="button"
                  onClick={reset}
                >
                  Send another message
                  <span aria-hidden="true">-&gt;</span>
                </button>
              </div>
            ) : (
              <>
                {state.errors && (
                  <p
                    className="contact-form-feedback is-error"
                    role="alert"
                  >
                    Something went wrong. Please try again.
                  </p>
                )}
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Your name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Name"
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-email">Email address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-message">Your message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      placeholder="Tell me a little about it..."
                      required
                    />
                  </div>
                  <button
                    disabled={state.submitting}
                    className="contact-submit"
                    type="submit"
                  >
                    {state.submitting ? "Sending..." : "Send message"}
                    <span aria-hidden="true">-&gt;</span>
                  </button>
                </form>
              </>
            )}
          </div>

          <span className="contact-divider" aria-hidden="true" />

          <aside className="contact-info-panel">
            <div className="contact-panel-heading">
              <span className="contact-panel-index">02 / DETAILS</span>
              <h3>Other ways to connect</h3>
              <p>
                Prefer email or social? Choose whichever works best for you.
              </p>
            </div>

            <div className="contact-details">
              {contactDetails.map((detail) => (
                <a
                  className="contact-detail"
                  href={detail.href}
                  key={detail.label}
                  target={detail.marker === "LOC" ? "_blank" : undefined}
                  rel={detail.marker === "LOC" ? "noreferrer" : undefined}
                >
                  <span className="contact-detail-marker" aria-hidden="true">
                    {detail.marker}
                  </span>
                  <span className="contact-detail-copy">
                    <span>{detail.label}</span>
                    <strong>{detail.value}</strong>
                  </span>
                  <span className="contact-detail-arrow" aria-hidden="true">
                    -&gt;
                  </span>
                </a>
              ))}
            </div>

            <div className="contact-social">
              <h4>Find me online</h4>
              <div className="contact-social-links">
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
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Contact;
