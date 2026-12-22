function Home() {

    return (
        <section id="home" className="home-section">

            <div className="container">

                <div className="row align-items-center">

                    {/* Introduction */}

                    <div className="col-md-7">

                        <h5 className="text-info mb-3">
                            HELLO, I'M
                        </h5>

                        <h1 className="display-3 fw-bold">
                            Sabyasachi Pattnayak
                        </h1>

                        <h2 className="text-info mb-4">
                            Mernstack Developer
                        </h2>

                        <p className="text-secondary fs-5">
                            MERN Stack Developer specializing in full-stack application development using React.js, Node.js, Express.js, and MongoDB. Experienced in creating REST APIs, implementing JWT-based authentication, and developing database-driven applications. Strong interest in backend engineering, application architecture, and building practical software solutions.
                        </p>

                        <div className="mt-4">

                            <a href="#projects" className="btn btn-info me-3">
                                View My Projects
                            </a>

                            <a href="#contact" className="btn btn-outline-light me-3">
                                Contact Me
                            </a>

                            <a
                                href="Resume/resume1.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline-info me-2" >
                                <i className="bi bi-file-earmark-pdf me-2"></i>
                                View Resume
                            </a>

                        </div>

                    </div>

                    {/* Profile Image Placeholder */}

                    <div className="col-md-5 text-center mt-5 mt-md-0">

                        <div className="profile-placeholder">
                            <img
                                src="/images/portfolio pic.png"
                                alt="Sabyasachi Pattnayak"
                                className="profile-image"
                            />
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Home;