import { projects } from "../data/projects.js";
import { TenantMark } from "../components/marks/TenantMark.jsx";
import { WhiteboardMark } from "../components/marks/WhiteboardMark.jsx";
import { DevThreadsMark } from "../components/marks/DevThreadsMark.jsx";
import { WikipediaMark } from "../components/marks/WikipediaMark.jsx";

const marks = {
  tenant: <TenantMark />,
  whiteboard: <WhiteboardMark />,
  devthreads: <DevThreadsMark />,
  wikipedia: <WikipediaMark />,
};

export const ProjectsPage = () => (
  <section className="page projects-page">
    <p className="section-label">Projects</p>
    <div className="projects-list">
      {projects.map((p) => (
        <article key={p.id} className="project-entry">
          {marks[p.key] ?? <div className="project-mark-placeholder" />}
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
                    GitHub ↗
                  </a>
                )}
                {p.live && (
                  <a
                    className="project-link"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live ↗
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
