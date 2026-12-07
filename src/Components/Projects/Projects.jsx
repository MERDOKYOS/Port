import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Project One",
    image: "https://picsum.photos/seed/portfolio-project-01/1200/800",
    githubUrl: "",
    demoUrl: "",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vitae sem at justo feugiat tincidunt. Integer feugiat, neque sed gravida interdum, arcu nisi placerat erat.",
  },
  {
    title: "Project Two",
    image: "https://picsum.photos/seed/portfolio-project-02/1200/800",
    githubUrl: "",
    demoUrl: "",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo, arcu a sodales blandit, ligula nibh luctus justo, vitae tempus erat lorem non urna.",
  },
  {
    title: "Project Three",
    image: "https://picsum.photos/seed/portfolio-project-03/1200/800",
    githubUrl: "",
    demoUrl: "",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec non turpis sed erat porttitor malesuada. Sed euismod, lorem id ultrices tristique, justo metus.",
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
