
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
                Passionate about building modern, responsive, and
                interactive full-stack web applications.
              </p>
            </div>
          </div>

          <div className="col-md-7">
            <h3 className="mb-3">
              Hello! I'm <span className="text-info">Sabyasachi</span>
            </h3>

            <p>
              I am a passionate MERN Stack Developer interested in
              building responsive, user-friendly, and interactive
              full-stack web applications.
            </p>

            <p>
              I work with MongoDB, Express.js, React.js, and Node.js,
              along with HTML, CSS, JavaScript, and Bootstrap.
              I enjoy developing both frontend and backend
              functionality, working with REST APIs, and managing
              databases to create complete web applications.
            </p>

            <p>
              My goal is to continuously improve my full-stack
              development skills, explore modern technologies,
              solve real-world problems, and build meaningful
              applications that deliver great user experiences.
            </p>

            <div className="row mt-4">
              <div className="col-6 mb-3">
                <strong className="text-info">Name:</strong>
                <p>Sabyasachi Pattnayak</p>
              </div>

              <div className="col-6 mb-3">
                <strong className="text-info">Role:</strong>
                <p>MERN Stack Developer</p>
              </div>

              <div className="col-6">
                <strong className="text-info">Technology:</strong>
                <p>HTML,css,javascript,react,Bootstrap,tailwind css,Node.js,Express.js,mongoDB</p>
              </div>

              <div className="col-6">
                <strong className="text-info">Focus:</strong>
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
