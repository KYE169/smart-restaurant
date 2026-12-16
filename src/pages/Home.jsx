import { Link } from "react-router-dom";
import { RESTAURANT } from "../config";

function Home() {
    return (
        <div className="card">
            <h1>Welcome to {RESTAURANT.name}</h1>
            <p>Fresh prairie food in Regina. Order online, book a table or plan an event.</p>
            <Link to="/menu">See the menu</Link> · <Link to="/reservations">Book a table</Link>
        </div>
    );
}

export default Home;