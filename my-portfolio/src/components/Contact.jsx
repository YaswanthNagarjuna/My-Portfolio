const Contact = () => {
    const contact = {
        email: "konijetinagarjuna@gmail.com",
        phoneDisplay: "+91-8106090757",
        phoneHref: "+918106090757",
        linkedin: "https://www.linkedin.com/in/yaswantha-nagarjuna-konijeti"
    };

    const socialLinks = [
        {
            name: "Email",
            url: `mailto:${contact.email}`,
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
            )
        },
        {
            name: "Phone",
            url: `tel:${contact.phoneHref}`,
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
            )
        }
    ];

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title reveal">Get In Touch</h2>
                <p className="section-subtitle reveal">Let's work together on your next project</p>

                <div className="contact-content">
                    <div className="contact-info reveal">
                        <div className="contact-card glass-strong">
                            <h3 className="gradient-text">Let's Connect</h3>
                            <p>
                                I'm always open to discussing new projects, creative ideas, or opportunities
                                to be part of your vision. Feel free to reach out!
                            </p>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                                </div>

                                <div className="contact-item">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                    </svg>
                                    <a href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>
                                </div>

                                {contact.linkedin && (
                                    <div className="contact-item">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                        </svg>
                                        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                                    </div>
                                )}
                            </div>

                            <div className="social-links">
                                {socialLinks.map((link, idx) => (
                                    <a
                                        key={idx}
                                        href={link.url}
                                        className="social-link glass"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title={link.name}
                                    >
                                        {link.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-wrapper reveal">
                        <form
                            className="contact-form glass-strong"
                            action={`https://formsubmit.co/${contact.email}`}
                            method="POST"
                        >
                            <input type="hidden" name="_subject" value="New Portfolio Contact Form Submission" />
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="text" name="_honey" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />

                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Your Name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="your.email@example.com"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="Your message..."
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <footer className="footer">
                <div className="container">
                    <p>&copy; 2024 K Y Nagarjuna. All rights reserved.</p>
                    <p className="gradient-text">Built with React & ❤️</p>
                </div>
            </footer>
        </section>
    );
};

export default Contact;
