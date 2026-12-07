import { Link, NavLink } from "react-router-dom";
import { RESTAURANT } from "../config";
import { useCart } from "../context/CartContext";

function Navbar() {
    const { itemCount } = useCart();
    return (
        <nav className="navbar">
            <Link to="/" className="brand">🌾 {RESTAURANT.name}</Link>
            <NavLink to="/menu">Menu</NavLink>
            <NavLink to="/reservations">Reservations</NavLink>
            <NavLink to="/track">Track Order</NavLink>
            <NavLink to="/cart">Cart ({itemCount})</NavLink>
            <NavLink to="/admin">Admin</NavLink>
        </nav>
    );
}

export default Navbar;