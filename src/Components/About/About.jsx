import { useEffect, useRef, useState } from "react";

const aboutSections = [
  {
    number: "01",
    title: "My journey & interests",
    text: "I'm developing my software skills through study and practical projects. I'm interested in full-stack development, problem-solving, and learning new technologies.",
  },
  {
    number: "02",
    title: "My focus & goals",
    text: "I'm exploring AI and building practical projects as I work toward becoming a skilled software developer and improving through real-world projects.",
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-section${isVisible ? " is-visible" : ""}`}
      id="about"
      aria-labelledby="about-title"
      ref={sectionRef}
    >
      <div className="about-shell">
        <div className="about-intro">
          <h2 className="about-visually-hidden" id="about-title">
            About Merdokyos Semeneh
          </h2>
          <div
            className="about-photo-placeholder"
            role="img"
            aria-label="Profile photo placeholder"
          >
            <span aria-hidden="true" />
          </div>
          <div className="about-summary">
            <p className="about-summary-label">Software development student</p>
            <p>
              I&apos;m <strong>Merdokyos Semeneh</strong>, building the skills
              to create useful software. I&apos;m interested in full-stack
              development, solving problems, and discovering new technologies.
            </p>
          </div>
        </div>

        <div className="about-story">
          {aboutSections.map((item) => (
            <article className="about-card" key={item.number}>
              <div className="about-card-meta">
                <span className="about-card-number">{item.number}</span>
                <span className="about-card-rule" aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
