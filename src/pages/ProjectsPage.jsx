import { projects } from "../data/projects.js";

export const ProjectsPage = () => (
  <section className="page projects-page">
    <h1 className="page-title">Projects</h1>
    <p className="page-lead">
      Selected full-stack and applied machine learning projects, with source and
      live links where available.
    </p>
    <div className="projects-list">
      {projects.map((p) => (
        <article key={p.id} className="project-entry">
          <div className="project-body">
            <div className="project-title-row">
              <h2 className="project-title">{p.title}</h2>
              <div className="project-links">
                {p.github && (
                  <a
                    className="project-link"
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}
                {p.live && (
                  <a
                    className="project-link"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live
                  </a>
                )}
              </div>
            </div>
            <p className="project-description">{p.description}</p>
            <p className="project-stack">{p.stack}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
