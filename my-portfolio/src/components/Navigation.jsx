const Navigation = () => {
    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <div className="nav-logo" onClick={() => scrollToSection('home')}>
                    <span>Nagarjuna.</span>
                </div>

                <ul className="nav-menu">
                    <li><a onClick={() => scrollToSection('about')}>About</a></li>
                    <li><a onClick={() => scrollToSection('skills')}>Skills</a></li>
                    <li><a onClick={() => scrollToSection('experience')}>Experience</a></li>
                    <li><a onClick={() => scrollToSection('projects')}>Projects</a></li>
                    <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
                    <li><button className="btn btn-primary btn-sm" onClick={() => scrollToSection('contact')}>Get In Touch</button></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navigation;
