export const ExternalLink = ({ href, className, children }) => (
  <a
    className={className}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
    <span className="external-arrow" aria-hidden="true">
      ↗
    </span>
    <span className="sr-only"> (opens in new tab)</span>
  </a>
);
