import { useState } from 'react';

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const projects = [
        {
            title: "Movie Streaming Platform",
            category: "capstone",
            categoryLabel: "Capstone Project",
            description: "Developed a comprehensive streaming platform with features like favorites, user authentication, and personalized recommendations. Built using microservices architecture with API Gateway for seamless user experience.",
            technologies: ["Java 11", "Angular 14", "Bootstrap 5", "Spring Boot"],
            features: [
                "Microservices architecture with API Gateway",
                "Favorites and watch later support",
                "Personalized recommendations"
            ],
            categoryColor: "green",
        },
        {
            title: "E-signet Health Portal",
            category: "professional",
            categoryLabel: "Professional Work",
            description: "Enterprise-level health portal with secure authentication system. Implemented QR code generation and 'Sign in with E-signet' capabilities for enhanced user experience and security.",
            technologies: ["React JS", "TypeScript", "Tailwind CSS", "Bootstrap 5"],
            features: [
                "Secure authentication flow integration",
                "QR code generation for identity workflows",
                "Reusable UI components for enterprise portal"
            ],
            categoryColor: "green",
        },
        {
            title: "IoT Dashboard & Widgets",
            category: "professional",
            categoryLabel: "Professional Work",
            description: "Real-time IoT monitoring dashboard with multiple data visualization widgets. Fixed critical bugs and enhanced Highcharts integrations for accurate real-time and historical trend analysis.",
            technologies: ["Angular", "Highcharts", "TypeScript", "Bootstrap"],
            features: [
                "Real-time and historical trend visualization",
                "Widget-level bug fixes and stability improvements",
                "Highcharts enhancements for legends and tooltips"
            ],
            categoryColor: "green",
        }
    ];

    const filters = [
        { key: 'all', label: 'All' },
        { key: 'professional', label: 'Professional' },
        { key: 'capstone', label: 'Capstone' }
    ];

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
                <p className="section-subtitle">A showcase of my work in building modern, responsive web applications</p>

                <div className="project-filters">
                    {filters.map((filter) => (
                        <button
                            key={filter.key}
                            className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter.key)}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project, idx) => (
                        <div 
                            key={project.title} 
                            className="project-card card reveal active" 
                            style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                            <div className="project-header">
                                <h3>{project.title}</h3>
                                <span className={`category-badge ${project.categoryColor}`}>{project.categoryLabel}</span>
                            </div>

                            <p className="project-description">{project.description}</p>

                            <div className="project-features">
                                <h4>Key Features:</h4>
                                <ul>
                                    {project.features.map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="project-tech">
                                {project.technologies.map((tech, techIdx) => (
                                    <span key={techIdx} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
