const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="about-content">
                    <div className="about-left">
                        <p className="about-intro">
                            Passionate and detail-oriented Frontend Developer with hands-on experience in building modern, responsive, and user-friendly web interfaces using JavaScript, React JS, HTML5, Tailwind CSS, and related technologies. Skilled in translating design concepts into seamless user experiences, optimizing performance, and ensuring cross-browser compatibility.
                        </p>

                        <div className="about-education">
                            <h3>Education</h3>
                            <div className="education-item accent-cyan">
                                <h4 className="gradient-text">B.Tech in Computer Science and Engineering</h4>
                                <p className="institution">Gudlavalleru Engineering College</p>
                                <p className="period">Aug 2016 - Sep 2020</p>
                            </div>

                            <h3>Certifications</h3>
                            <div className="education-item accent-green">
                                <h4 className="certification-title">Full Stack Software Engineer</h4>
                                <p className="institution">NIIT</p>
                                <p className="period">Java and Angular Technology Stack</p>
                            </div>
                        </div>
                    </div>

                    <div className="about-right">
                        <div className="about-features">
                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="16 18 22 12 16 6"></polyline>
                                        <polyline points="8 6 2 12 8 18"></polyline>
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <h3>Clean Code</h3>
                                    <p>Writing maintainable, scalable, and efficient code following best practices</p>
                                </div>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polygon points="12 2 22 7 12 12 2 7 12 2"></polygon>
                                        <polyline points="2 12 12 17 22 12"></polyline>
                                        <polyline points="2 17 12 22 22 17"></polyline>
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <h3>Modern Stack</h3>
                                    <p>Expertise in React, Angular, TypeScript and modern frontend technologies</p>
                                </div>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <h3>Performance</h3>
                                    <p>Optimizing applications for speed, responsiveness, and user experience</p>
                                </div>
                            </div>
                        </div>

                        <div className="about-stats">
                            <div className="stat-box card">
                                <h4 className="gradient-text">2+</h4>
                                <p>Years Experience</p>
                            </div>
                            <div className="stat-box card">
                                <h4 className="certification-title">15+</h4>
                                <p>Projects Completed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
