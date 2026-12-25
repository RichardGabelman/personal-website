import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `nav-link${isActive ? " nav-link-active" : ""}`;

export const Nav = () => (
  <nav className="nav" aria-label="Primary">
    <NavLink to="/" end className={navLinkClass}>
      Home
    </NavLink>
    <NavLink to="/projects" className={navLinkClass}>
      Projects
    </NavLink>
    <NavLink to="/open-source" className={navLinkClass}>
      Open Source
    </NavLink>
    {/* Writing is hidden from the nav until posts exist. To re-enable, restore:
    <NavLink to="/writing" className={navLinkClass}>
      Writing
    </NavLink>
    The /writing route and WritingPage remain in place. */}
  </nav>
);
