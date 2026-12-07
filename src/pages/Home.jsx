import { Link } from "react-router-dom";
import { useNotify } from "../context/NotificationContext";

function Home() {
    const notify = useNotify();
    return (
    <div>
        <h1>Welcome to Prairie Table</h1>
        <p>Fresh prairie food in Regina.</p>
        <Link to="/menu">See the menu</Link>
        <button onClick={() => notify("Hello! This is a toast.")}>Test toast</button>
    </div>
  );
}

export default Home;