import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { RESTAURANT } from "../config";

function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        {RESTAURANT.name} · {RESTAURANT.address} · {RESTAURANT.phone}
      </footer>
    </div>
  );
}

export default Layout;