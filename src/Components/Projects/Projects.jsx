import { useState } from "react";

const projects = [
  {
    title: "Project One",
    image: "https://picsum.photos/seed/portfolio-project-01/1200/800",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vitae sem at justo feugiat tincidunt. Integer feugiat, neque sed gravida interdum, arcu nisi placerat erat.",
  },
  {
    title: "Project Two",
    image: "https://picsum.photos/seed/portfolio-project-02/1200/800",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo, arcu a sodales blandit, ligula nibh luctus justo, vitae tempus erat lorem non urna.",
  },
  {
    title: "Project Three",
    image: "https://picsum.photos/seed/portfolio-project-03/1200/800",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec non turpis sed erat porttitor malesuada. Sed euismod, lorem id ultrices tristique, justo metus.",
  },
];

const Projects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const selectedProject = projects[selectedProjectIndex];

  return (
    <section
      className="projects-section"
      id="project"
      aria-labelledby="projects-title"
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
              <button
                className={`project-preview${selectedProjectIndex === index ? " is-selected" : ""}`}
                key={project.title}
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
                <span className="project-preview-indicator" aria-hidden="true" />
              </button>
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
