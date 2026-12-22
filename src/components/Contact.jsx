function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you! Your message form is ready.");
    };

    return (
        <section id="contact" className="contact-section py-5">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">Contact Me</h2>
                    <p className="section-subtitle">
                        Have a project or opportunity? Let's connect!
                    </p>
                </div>

                <div className="row g-4">
                    {/* Contact Information */}
                    <div className="col-md-5">
                        <div className="contact-info p-4 h-100">
                            <h3 className="mb-4">Let's Talk</h3>

                            <p className="text-secondary">
                                I'm always interested in discussing new projects,
                                creative ideas, and opportunities.
                            </p>

                            <div className="contact-item mt-4">
                                <i className="bi bi-envelope-fill"></i>
                                <div>
                                    <h6>Email</h6>
                                    <p>sabyasachipattnayak08@gmail.com</p>
                                </div>
                            </div>

                            <div className="contact-item mt-4">
                                <i className="bi bi-geo-alt-fill"></i>
                                <div>
                                    <h6>Location</h6>
                                    <p>Banglor,India</p>
                                </div>
                            </div>

                            <div className="mt-5">
                                <h5>Connect With Me</h5>

                                {/* <a href="https://github.com/" target="_blank" rel="noreferrer" className="social-link">
                  <i className="bi bi-github"></i>
                </a> */}

                                <a
                                    href="https://www.linkedin.com/in/Sabyasachi-pattnayak/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link">
                                    <i className="bi bi-linkedin"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="col-md-7">
                        <div className="contact-form p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Your Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Your Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Subject</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter subject"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Message</label>
                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        placeholder="Write your message..."
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-info px-4">
                                    Send Message <i className="bi bi-send ms-2"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;