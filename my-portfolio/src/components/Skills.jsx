const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend",
            color: "cyan",
            skills: ["React JS", "Angular", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
        },
        {
            title: "Backend",
            color: "green",
            skills: ["Java", "Spring Boot", "Spring MVC"]
        },
        {
            title: "Database",
            color: "purple",
            skills: ["MySQL", "MongoDB"]
        },
        {
            title: "Tools & Others",
            color: "orange",
            skills: ["Git", "Docker", "IntelliJ", "VS Code", "Postman", "Highcharts"]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
                <p className="section-subtitle">Technologies and tools I use to bring ideas to life</p>

                <div className="skills-grid">
                    {skillCategories.map((category, idx) => (
                        <div key={idx} className="skill-category card reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                            <h3 className="gradient-text">{category.title}</h3>
                            <div className="skills-list">
                                {category.skills.map((skill, skillIdx) => (
                                    <span key={skillIdx} className={`tech-tag ${category.color}`}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
