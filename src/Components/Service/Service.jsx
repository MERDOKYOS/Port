import { useEffect, useRef, useState } from "react";
import "./service.css";

const services = [
  {
    number: "01",
    category: "WEB APPLICATIONS",
    title: "Web application development",
    description:
      "I can help turn a clear idea into a working React application, with responsive behavior and useful, well-structured features.",
    tags: ["React", "Responsive"],
  },
  {
    number: "02",
    category: "FRONTEND",
    title: "Frontend implementation",
    description:
      "I build interfaces from existing layouts and connect buttons, forms, and other interactions to the application.",
    tags: ["UI development", "Interactions"],
  },
  {
    number: "03",
    category: "AI & WEB",
    title: "AI prototypes",
    description:
      "I’m exploring practical AI features for web apps, from API-connected experiments to small tools that help with everyday tasks.",
    tags: ["AI experiments", "Web features"],
  },
  {
    number: "04",
    category: "ITERATION",
    title: "Problem-solving & improvements",
    description:
      "I can help troubleshoot front-end issues, refine existing features, and make applications work more smoothly across screen sizes.",
    tags: ["Debugging", "Refinement"],
  },
];

const Service = () => {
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
      { threshold: 0.1 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`services-section${isVisible ? " is-visible" : ""}`}
      id="services"
      aria-labelledby="services-title"
      ref={sectionRef}
    >
      <div className="services-shell">
        <header className="services-heading">
          <p className="services-eyebrow">
            <span aria-hidden="true" />
            Development services
          </p>
          <h2 id="services-title">
            Practical code.
            <span> Useful ideas.</span>
          </h2>
          <p className="services-intro">
            I&apos;m a software development student growing these skills
            through hands-on projects. These are the areas I&apos;m most
            interested in contributing to.
          </p>
        </header>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <span className="service-category">{service.category}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-tags" aria-label="Related areas">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <a className="services-cta" href="#contact">
          Have an idea or a problem to solve?
          <span>Let&apos;s talk</span>
          <span className="services-cta-arrow" aria-hidden="true">
            -&gt;
          </span>
        </a>
      </div>
    </section>
  );
};

export default Service;
