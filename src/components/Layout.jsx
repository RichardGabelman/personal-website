import { Outlet } from "react-router-dom";
import { Nav } from "./Nav.jsx";
import { Footer } from "./Footer.jsx";

export const Layout = () => (
  <div className="App">
    <header className="site-header">
      <div className="site-header-inner">
        <p className="site-title">Richard Gabelman</p>
        <Nav />
      </div>
    </header>
    <main className="site-main">
      <Outlet />
    </main>
    <Footer />
  </div>
);
