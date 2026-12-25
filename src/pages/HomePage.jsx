import { ExternalLink } from "../components/ExternalLink.jsx";

export const HomePage = () => (
  <section className="page home-page">
    <h1 className="page-title">Hi, I&apos;m Richard Gabelman III.</h1>
    <p className="page-lead">
      CS grad from SDSU. I build full-stack web applications and focus on
      technology that serves people, with interests across software
      engineering, civic tech, and government and politics.
    </p>
    <nav className="contact-links" aria-label="Contact">
      <a className="contact-link" href="mailto:hello@richardgabelman.com">
        Email
      </a>
      <ExternalLink
        className="contact-link"
        href="https://github.com/RichardGabelman"
      >
        GitHub
      </ExternalLink>
      <ExternalLink
        className="contact-link"
        href="https://www.linkedin.com/in/richard-gabelman/"
      >
        LinkedIn
      </ExternalLink>
    </nav>
  </section>
);
