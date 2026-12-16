import { Link, NavLink } from "react-router-dom";
import { RESTAURANT } from "../config";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { itemCount } = useCart();
    const { user, signOut } = useAuth();
    return (
        <nav className="navbar">
            <Link to="/" className="brand">🌾 {RESTAURANT.name}</Link>
            <NavLink to="/menu">Menu</NavLink>
            <NavLink to="/reservations">Reservations</NavLink>
            <NavLink to="/track">Track Order</NavLink>
            <NavLink to="/cart">Cart ({itemCount})</NavLink>
            {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
            {user
                ? <button onClick={signOut}>Log out ({user.name})</button>
                : <NavLink to="/login">Log in</NavLink>}
        </nav>
    );
}

export default Navbar;