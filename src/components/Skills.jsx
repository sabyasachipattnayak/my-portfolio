
function Skills() {
  const skills = [
    // Frontend Skills
    { name: "HTML5", percentage: 90, icon: "bi-filetype-html" },
    { name: "CSS3", percentage: 85, icon: "bi-filetype-css" },
    { name: "JavaScript", percentage: 80, icon: "bi-filetype-js" },
    { name: "React.js", percentage: 75, icon: "bi-code-slash" },
    { name: "Bootstrap 5", percentage: 85, icon: "bi-bootstrap" },
    { name: "Tailwind CSS", percentage: 70, icon: "bi-wind" },

    // Backend Skills
    { name: "Node.js", percentage: 75, icon: "bi-server" },
    { name: "Express.js", percentage: 75, icon: "bi-hdd-network" },
    { name: "REST API", percentage: 80, icon: "bi-cloud-arrow-down" },

    // Database Skills
    { name: "MongoDB", percentage: 75, icon: "bi-database" },
    { name: "Mongoose", percentage: 70, icon: "bi-database-check" },
    { name: "SQL", percentage: 75, icon: "bi-database-fill" },

    // Authentication & Tools
    { name: "JWT Authentication", percentage: 70, icon: "bi-shield-lock" },
    { name: "Git & GitHub", percentage: 40, icon: "bi-github" },
    { name: "Postman", percentage: 80, icon: "bi-send" },
    { name: "NPM", percentage: 75, icon: "bi-box" },
  ];

  return (
    <section id="skills" className="skills-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I work with
          </p>
        </div>

        <div className="row">
          {skills.map((skill, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div className="skill-card p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">
                    <i className={`bi ${skill.icon} me-2 text-info`}></i>
                    {skill.name}
                  </h5>
                  <span className="text-info">{skill.percentage}%</span>
                </div>

                <div className="progress skill-progress">
                  <div
                    className="progress-bar bg-info"
                    role="progressbar"
                    style={{ width: `${skill.percentage}%` }}
                    aria-valuenow={skill.percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
