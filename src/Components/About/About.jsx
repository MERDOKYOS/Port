const About = () => {
  return (
    <div>
      <section id="about">
        <div className="about-container">
          <div className="about-left">
            <h1>About Me</h1>
            <h3>MERDOKYOS SEMENEH</h3>
            <p>
              I’m a developer and designer creating clean, user-focused digital
              experiences. I specialize in web design, development, and graphic
              design. I thrive on tech trends, sketching ideas, and
              strategy-driven creativity.
            </p>
          </div>
          <div className="about-right">
            <p>
              <b> Skills</b>
            </p>
            <div className="tab-con">
              <button
                //    onclick="clickTab(event,'front')"
                className="tabs front"
              >
                Frontend
              </button>
              <button
                // onclick="clickTab(event,'back')"
                className="tabs active back"
              >
                Backend
              </button>
            </div>

            <div id="front" className="skill-con fade">
              <p>Languages</p>
              <div className="skill-item">
                <span>HTML/CSS</span>
                <div className="progress">
                  <div
                  //   style="width: 90%"
                  ></div>
                </div>
              </div>
              <div className="skill-item">
                <span>JavaScript</span>
                <div className="progress">
                  <div
                  //   style="width: 80%"
                  ></div>
                </div>
              </div>
              <div className="skill-item">
                <span>React</span>
                <div className="progress">
                  <div
                  //   style="width: 75%"
                  ></div>
                </div>
              </div>
            </div>

            <div id="back" className="skill-con active fade">
              <h3>Languages</h3>
              <div className="skill-item">
                <span>PHP</span>
                <div className="progress">
                  <div
                  //   style="width: 75%"
                  ></div>
                </div>
              </div>
              <div className="skill-item">
                <span>MySQL</span>
                <div className="progress">
                  <div
                  //   style="width: 85%"
                  ></div>
                </div>
              </div>
              <div className="skill-item">
                <span>Node.js</span>
                <div className="progress">
                  <div
                  //   style="width: 85%"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
