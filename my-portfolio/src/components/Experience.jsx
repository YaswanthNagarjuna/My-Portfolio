const Experience = () => {
    const experiences = [
        {
            title: "Trainee Product Engineering (UI Developer)",
            company: "5Sec Cyberpwn Technologies",
            location: "India",
            period: "Dec 2022 - Sep 2023",
            responsibilities: [
                "Contributed to digital foundational identity systems for secure and efficient identity workflows",
                "Developed the UI for E-signet Health Portal with QR generation and seamless sign-in flow",
                "Built login-with-E-signet authentication snippets for secure and efficient user onboarding",
                "Designed responsive telecom services UI and resolved critical bugs to improve platform stability",
                "Collaborated with cross-functional teams to optimize code quality and maintain clean, reusable UI components"
            ],
            technologies: ["React JS", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "Bootstrap 5", "HTML5", "CSS3"]
        },
        {
            title: "Frontend Developer",
            company: "Faclon Labs",
            location: "India",
            period: "June 2025 - Present",
            responsibilities: [
                "Implemented multilingual architecture across IoT dashboards and widgets for dynamic language switching and translated UI labels, tooltips, and notifications",
                "Revamped Highcharts integrations by redesigning tooltip logic, legend interactions, hover states, multi-series comparison, and time-based rendering",
                "Architected and developed the Trender application for multi-device analytics with real-time and historical charting",
                "Delivered event filtering controls, global time picker, alias mapping, improved CSV/Excel export, and iframe-based dynamic tooltip integrations",
                "Stabilized core widgets (Page Frame, Line Chart, Pie Chart, Image Upload, Event Analyzer, Custom Sections) by fixing data-fetch cancellations, dropdown inconsistencies, and layout defects",
                "Improved performance through reusable Angular components, RxJS subscription optimization, reduced redundant API calls, and better state handling",
                "Enhanced IoT integrations for Steamtrap monitoring, vibration sensor trends, and raw sensor sync between backend streams and frontend charts"
            ],
            technologies: ["Angular", "React", "TypeScript", "Highcharts", "RxJS", "HTML5", "Bootstrap", "i18n"]
        }
    ];

    return (
        <section id="experience" className="experience-section">
            <div className="container">
                <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
                <p className="section-subtitle">My professional journey building exceptional user experiences</p>

                <div className="timeline">
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="timeline-item reveal" style={{ animationDelay: `${idx * 0.2}s` }}>
                            <div className="timeline-dot"></div>
                            <div className="timeline-content card">
                                <div className="timeline-header">
                                    <h3>{exp.title}</h3>
                                    <div className="company-info">
                                        <div className="company-name">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                            </svg>
                                            <span className="gradient-text">{exp.company}</span>
                                        </div>
                                        <div className="period">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                                <line x1="3" y1="10" x2="21" y2="10"></line>
                                            </svg>
                                            {exp.period}
                                        </div>
                                        <div className="location">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                                <circle cx="12" cy="10" r="3"></circle>
                                            </svg>
                                            {exp.location}
                                        </div>
                                    </div>
                                </div>

                                <h4>Key Responsibilities:</h4>
                                <ul className="responsibilities-list">
                                    {exp.responsibilities.map((resp, respIdx) => (
                                        <li key={respIdx}>{resp}</li>
                                    ))}
                                </ul>

                                <div className="tech-section">
                                    <h4>Technologies Used:</h4>
                                    <div className="tech-tags">
                                        {exp.technologies.map((tech, techIdx) => (
                                            <span key={techIdx} className="tech-tag cyan">{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
