import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Nav } from "./Nav.jsx";
import { Footer } from "./Footer.jsx";

const SITE_NAME = "Richard Gabelman III";

const ROUTE_TITLES = {
  "/": null,
  "/projects": "Projects",
  "/open-source": "Open Source",
  "/writing": "Writing",
};

const normalizePath = (pathname) =>
  pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;

export const Layout = () => {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const path = normalizePath(pathname);
    const pageTitle = path in ROUTE_TITLES ? ROUTE_TITLES[path] : "Page not found";
    document.title = pageTitle ? `${pageTitle} | ${SITE_NAME}` : SITE_NAME;

    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    mainRef.current?.focus();
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="App">
        <header className="site-header">
          <div className="site-header-inner">
            <Link className="site-title" to="/">
              Richard Gabelman <span className="name-suffix">III</span>
            </Link>
            <Nav />
          </div>
        </header>
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="site-main"
        >
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
};
