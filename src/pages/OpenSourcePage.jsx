import { openSource } from "../data/openSource.js";

export const OpenSourcePage = () => (
  <section className="page open-source-page">
    <p className="section-label">Open Source</p>
    <h1 className="page-title">Open Source</h1>
    <p className="page-lead">
      Selected contributions to open source projects.
    </p>

    <div className="oss-list">
      {openSource.map((repo) => (
        <div key={repo.repoUrl} className="oss-repo">
          <h2 className="oss-repo-name">
            <a href={repo.repoUrl} target="_blank" rel="noopener noreferrer">
              {repo.repoName} ↗
            </a>
          </h2>
          {repo.summary && <p className="oss-repo-summary">{repo.summary}</p>}
          <ul className="oss-contributions">
            {repo.contributions.map((c) => (
              <li key={c.url} className="oss-contribution">
                <a
                  className="oss-contribution-link"
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.title}
                </a>
                {c.note && <p className="oss-contribution-note">{c.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);
