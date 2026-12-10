import { Link } from "react-router-dom";

export const NotFoundPage = () => (
  <section className="page not-found-page">
    <h1 className="page-title">Page not found</h1>
    <p className="page-lead">
      The page you&apos;re looking for doesn&apos;t exist.
    </p>
    <Link className="text-link" to="/">
      Back home
    </Link>
  </section>
);
