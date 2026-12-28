import { useEffect, useRef, useState } from "react";
import maintenaPreview from "../../assets/images/project-maintena.svg";
import weatherPreview from "../../assets/images/project-weather.svg";
import travelMatePreview from "../../assets/images/project-travelmate.svg";

const projects = [
  {
    title: "Maintena",
    image: maintenaPreview,
    githubUrl: "https://github.com/MERDOKYOS/Maintena",
    demoUrl: "https://maintena-rho.vercel.app/",
    description:
      "A university facilities platform for reporting campus maintenance issues and helping teams manage them through resolution.",
  },
  {
    title: "Weather",
    image: weatherPreview,
    githubUrl: "https://github.com/MERDOKYOS/Weather",
    demoUrl: "https://weather-zeta-ecru-27.vercel.app/",
    description:
      "A weather app for searching cities and viewing current conditions, hourly updates, and multi-day forecasts with weather-aware visuals.",
  },
  {
    title: "TravelMate",
    image: travelMatePreview,
    githubUrl: "https://github.com/MERDOKYOS/TravelMate",
    demoUrl: "https://travel-mate-pied.vercel.app/",
    description:
      "A peer-to-peer delivery platform connecting people sending packages between Ethiopian cities with travelers already heading that way.",
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const selectedProject = projects[selectedProjectIndex];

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
      className={`projects-section${isVisible ? " is-visible" : ""}`}
      id="project"
      aria-labelledby="projects-title"
      ref={sectionRef}
    >
      <div className="projects-shell">
        <div className="projects-heading">
          <p className="projects-eyebrow">
            <span aria-hidden="true" />
            A few things I&apos;ve been building
          </p>
          <h2 id="projects-title">Selected projects</h2>
          <p className="projects-intro">
            Choose an image to explore each project.
          </p>
        </div>

        <div className="projects-layout">
          <div
            className="projects-gallery"
            role="group"
            aria-label="Project previews"
          >
            {projects.map((project, index) => (
              <article
                className={`project-tile${selectedProjectIndex === index ? " is-selected" : ""}`}
                key={project.title}
              >
                <button
                  className="project-preview"
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-pressed={selectedProjectIndex === index}
                  aria-controls="project-details"
                  onClick={() => setSelectedProjectIndex(index)}
                >
                  <img
                    src={project.image}
                    alt=""
                    loading={index === 0 ? "eager" : "lazy"}
                    referrerPolicy="no-referrer"
                  />
                  <span className="project-preview-shade" aria-hidden="true" />
                  <span className="project-preview-label">
                    <span>{`0${index + 1}`}</span>
                    {project.title}
                  </span>
                  <span
                    className="project-preview-indicator"
                    aria-hidden="true"
                  />
                </button>
                <div
                  className="project-actions"
                  aria-label={`${project.title} links`}
                >
                  {[
                    { label: "GitHub", url: project.githubUrl },
                    { label: "Live Demo", url: project.demoUrl },
                  ].map(({ label, url }) =>
                    url ? (
                      <a
                        className="project-action"
                        href={url}
                        key={label}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span
                        className="project-action is-unavailable"
                        key={label}
                        aria-disabled="true"
                        title={`Add the ${label} URL to this project in Projects.jsx`}
                      >
                        {label}
                        <span aria-hidden="true">↗</span>
                      </span>
                    ),
                  )}
                </div>
              </article>
            ))}
          </div>

          <article
            className="project-details"
            id="project-details"
            aria-live="polite"
            aria-label={`${selectedProject.title} details`}
          >
            <div className="project-details-content" key={selectedProject.title}>
              <p className="project-detail-index">
                PROJECT <span>{`0${selectedProjectIndex + 1}`}</span>
                <span className="project-index-rule" aria-hidden="true" />
                {`0${projects.length}`}
              </p>
              <h3>{selectedProject.title}</h3>
              <p className="project-description">
                {selectedProject.description}
              </p>
              <div className="project-detail-footer">
                <span>Selected work</span>
                <span className="project-detail-dot" aria-hidden="true" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Projects;
