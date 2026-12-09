import { Link } from "react-router-dom";

export const HomePage = () => (
  <section className="page home-page">
    <p className="section-label">About</p>
    <h1 className="page-title">Hi, I&apos;m Richard Gabelman.</h1>
    <p className="page-lead">
      CS grad from SDSU. I build full-stack web apps and care about technology
      that&apos;s actually useful to people.
    </p>
    <div className="home-links">
      <Link className="text-link" to="/projects">
        Projects →
      </Link>
      <Link className="text-link" to="/open-source">
        Open Source →
      </Link>
      <Link className="text-link" to="/writing">
        Writing →
      </Link>
    </div>
    <nav className="contact-links" aria-label="Contact">
      <a className="contact-link" href="mailto:richardgabelman@gmail.com">
        Email
      </a>
      <a
        className="contact-link"
        href="https://github.com/RichardGabelman"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>
      <a
        className="contact-link"
        href="https://www.linkedin.com/in/richard-gabelman/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
    </nav>
  </section>
);
