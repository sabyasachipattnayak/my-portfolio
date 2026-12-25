
function About() {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Get to know more about me
          </p>
        </div>

        <div className="row align-items-center">
          <div className="col-md-5 mb-4 mb-md-0">
            <div className="about-card text-center p-4">
              <i className="bi bi-code-slash about-icon"></i>

              <h3 className="mt-3">MERN Stack Developer</h3>

              <p>
                Focused on developing scalable web applications,
                building efficient backend systems, and creating
                seamless frontend experiences.
              </p>
            </div>
          </div>

          <div className="col-md-7">
            <h3 className="mb-3">
              Hello! I'm <span className="text-info">Sabyasachi</span>
            </h3>

            <p>
              I'm a Full Stack Developer and MCA graduate with a focus
              on developing web applications using the MERN stack.
              I enjoy transforming ideas into practical solutions
              through clean code, thoughtful design, and efficient development.
            </p>

            <p>
              My technical experience includes React.js, Node.js,
              Express.js, and MongoDB, along with JavaScript,
              Bootstrap, Tailwind CSS, and REST API integration.
              I enjoy working across the development lifecycle,
              from building responsive interfaces to implementing
              backend functionality and database operations.
            </p>

            <p>
              My goal is to continuously improve my full-stack
              development skills  through hands-on projects, explore modern technologies,
              solve real-world problems, and build meaningful
              applications that deliver great user experiences.
            </p>

            <div className="row mt-4">
              <div className="col-6 mb-3">
                <strong className="text-info">Name:</strong>
                <p>Sabyasachi Pattnayak</p>
              </div>

              <div className="col-6 mb-3">
                <strong className="text-info">Qualification:</strong>
                <p>MCA Graduate</p>
              </div>

              <div className="col-6">
                <strong className="text-info">Role:</strong>
                <p>MERN Stack Developer</p>
              </div>

              <div className="col-6">
                <strong className="text-info">Specialization:</strong>
                <p>Full Stack Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
