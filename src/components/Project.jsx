function Project() {
  const projects = [
    {
      id: 1,
      title: "My-Mart",
      description:
        "A shopping application featuring product listings, product details, and navigation using React Router.",
      technologies: ["React.js", "React Router", "Bootstrap", "API"],
      icon: "bi-cart3",
    },
    {
      id: 2,
      title: "Expense Tracker",
      description:
        "An expense management application that allows users to add, view, delete, and calculate their expenses.",
      technologies: ["React.js", "JavaScript", "Bootstrap"],
      icon: "bi-wallet2",
    },
    {
      id: 3,
      title: "TimePass - Social Media App",
      description:
        "A full-stack social media application inspired by Instagram, where users can register, log in, create posts, like and comment on posts, follow/unfollow users, manage profiles, and search for users.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "Bootstrap",
      ],
      icon: "bi-instagram",
    },
    {
      id: 4,
      title: "Swiggy UI Clone",
      description:
        "A restaurant listing interface inspired by Swiggy, displaying restaurant information through reusable components.",
      technologies: ["React.js", "JavaScript", "CSS"],
      icon: "bi-shop",
    },
  ];

  return (
    <section id="projects" className="projects-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            Some projects I have built using React and JavaScript
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-6" key={project.id}>
              <div className="project-card p-4 h-100">
                <div className="project-icon mb-3">
                  <i className={`bi ${project.icon}`}></i>
                </div>

                <h4>{project.title}</h4>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="d-flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, index) => (
                    <span className="tech-badge" key={index}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;