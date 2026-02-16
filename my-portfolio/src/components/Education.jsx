const Education = () => {
    const education = [
        {
            degree: "Bachelor of Technology",
            field: "Computer Science Engineering",
            institution: "University Name",
            period: "2018 - 2022",
            description: "Focused on software development, algorithms, and web technologies. Graduated with honors.",
            achievements: ["Dean's List", "Best Project Award", "Tech Club President"]
        },
        {
            degree: "Higher Secondary",
            field: "Science",
            institution: "High School Name",
            period: "2016 - 2018",
            description: "Specialized in Mathematics, Physics, and Computer Science.",
            achievements: ["Top 5% of class", "Science Olympiad Winner"]
        }
    ];

    return (
        <section id="education" className="education-section">
            <div className="container">
                <h2 className="section-title reveal">Education</h2>
                <p className="section-subtitle reveal">Academic background</p>

                <div className="education-grid">
                    {education.map((edu, idx) => (
                        <div key={idx} className="education-card card reveal" style={{ animationDelay: `${idx * 0.2}s` }}>
                            <div className="education-icon glass">
                                <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                                    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                                </svg>
                            </div>

                            <div className="education-content">
                                <h3>{edu.degree}</h3>
                                <h4 className="gradient-text">{edu.field}</h4>
                                <p className="institution">{edu.institution}</p>
                                <p className="period">{edu.period}</p>
                                <p className="description">{edu.description}</p>

                                {edu.achievements && edu.achievements.length > 0 && (
                                    <div className="achievements">
                                        <h5>Achievements:</h5>
                                        <ul>
                                            {edu.achievements.map((achievement, achIdx) => (
                                                <li key={achIdx}>{achievement}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
