import { projects } from "../data/projects.js";
import { ExternalLink } from "../components/ExternalLink.jsx";

export const ProjectsPage = () => (
  <section className="page projects-page">
    <h1 className="page-title">Projects</h1>
    <p className="page-lead">
      Selected projects, with source and live links where available.
    </p>
    <div className="projects-list">
      {projects.map((p) => {
        const primaryUrl = p.live || p.github;

        return (
          <article
            key={p.id}
            className={`project-entry${p.featured ? " project-entry-featured" : ""}`}
          >
            <div className="project-body">
              <div className="project-title-row">
                <h2 className="project-title">
                  {primaryUrl ? (
                    <ExternalLink
                      className="project-title-link"
                      href={primaryUrl}
                    >
                      {p.title}
                    </ExternalLink>
                  ) : (
                    p.title
                  )}
                </h2>
                <div className="project-links">
                  {p.github && (
                    <ExternalLink className="project-link" href={p.github}>
                      GitHub
                    </ExternalLink>
                  )}
                  {p.live && (
                    <ExternalLink className="project-link" href={p.live}>
                      Live
                    </ExternalLink>
                  )}
                </div>
              </div>
              <p className="project-description">{p.description}</p>
              <p className="project-stack">{p.stack}</p>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);
