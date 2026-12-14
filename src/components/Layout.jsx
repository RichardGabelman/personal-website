import { Link, Outlet } from "react-router-dom";
import { Nav } from "./Nav.jsx";
import { Footer } from "./Footer.jsx";

export const Layout = () => (
  <div className="App">
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-title" to="/">
          Richard Gabelman <span className="name-suffix">III</span>
        </Link>
        <Nav />
      </div>
    </header>
    <main className="site-main">
      <Outlet />
    </main>
    <Footer />
  </div>
);
