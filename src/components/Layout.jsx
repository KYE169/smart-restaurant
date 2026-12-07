import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { RESTAURANT } from "../config";
import Chatbot from "./Chatbot";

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
            <Chatbot />
        </div>
    );
}

export default Layout;