import portfolioData from '../data/portfolioData';

function App() {
    const { name, role, summary, about, skills, projects, contact } = portfolioData;

    return (
        <main className="page-shell">
            <section className="hero">
                <div>
                    <p className="eyebrow">Portfolio</p>
                    <h1>{name}</h1>
                    <h2>{role}</h2>
                    <p className="summary">{summary}</p>
                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-primary">
                            View Projects
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            Contact Me
                        </a>
                    </div>
                </div>
            </section>

            <section className="section" id="about">
                <h3>About</h3>
                {about.map((item) => (
                    <p key={item}>{item}</p>
                ))}
            </section>

            <section className="section" id="skills">
                <h3>Skills</h3>
                <div className="skill-list">
                    {skills.map((skill) => (
                        <span key={skill} className="chip">
                            {skill}
                        </span>
                    ))}
                </div>
            </section>

            <section className="section" id="projects">
                <h3>Selected Projects</h3>
                <div className="project-grid">
                    {projects.map((project) => (
                        <article key={project.title} className="card">
                            <div className="card-header">
                                <h4>{project.title}</h4>
                                {project.featured ? <span className="featured-badge">Proud Project</span> : null}
                            </div>
                            {project.tagline ? <p className="tagline">{project.tagline}</p> : null}
                            <p>{project.description}</p>
                            {project.technicalSummary ? <p className="technical-summary">{project.technicalSummary}</p> : null}
                            <ul>
                                {project.stack.map((tech) => (
                                    <li key={tech}>{tech}</li>
                                ))}
                            </ul>
                            {project.link ? (
                                <a href={project.link} className="project-link" target="_blank" rel="noreferrer">
                                    View project
                                </a>
                            ) : null}
                        </article>
                    ))}
                </div>
            </section>

            <section className="section" id="contact">
                <h3>Contact</h3>
                <p>Let&apos;s connect and build something meaningful together.</p>
                <div className="contact-links">
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    <a href={contact.github} target="_blank" rel="noreferrer">
                        GitHub
                    </a>
                    <a href={contact.linkedin} target="_blank" rel="noreferrer">
                        LinkedIn
                    </a>
                </div>
            </section>
        </main>
    );
}

export default App;
