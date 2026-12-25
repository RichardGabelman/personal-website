import { openSource } from "../data/openSource.js";
import { ExternalLink } from "../components/ExternalLink.jsx";

export const OpenSourcePage = () => (
  <section className="page open-source-page">
    <h1 className="page-title">Open Source</h1>
    <p className="page-lead">
      Selected contributions to open source projects.
    </p>

    <div className="oss-list">
      {openSource.map((repo) => (
        <div key={repo.repoUrl} className="oss-repo">
          <h2 className="oss-repo-name">
            <ExternalLink href={repo.repoUrl}>{repo.repoName}</ExternalLink>
          </h2>
          {repo.summary && <p className="oss-repo-summary">{repo.summary}</p>}
          <ul className="oss-contributions">
            {repo.contributions.map((c) => (
              <li key={c.url} className="oss-contribution">
                <ExternalLink className="oss-contribution-link" href={c.url}>
                  {c.title}
                </ExternalLink>
                {c.note && <p className="oss-contribution-note">{c.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);
