import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useNotify } from "../context/NotificationContext";
import { createOrder } from "../api/api";
import { money } from "../utils/format";
import { TAX_RATE, DELIVERY_FEE } from "../config";

function Cart() {
    const { cart, removeFromCart, clearCart } = useCart();
    const notify = useNotify();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", phone: "", type: "pickup", address: "" });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const order = await createOrder({
                type: form.type,
                customer: { name: form.name, phone: form.phone, address: form.address },
                items: cart,
            });
            clearCart();
            notify(`Order #${order.id} placed!`);
            navigate(`/track/${order.id}`);
        } catch (err) {
            notify(err.message, "error");
        }
    }

    if (cart.length === 0) {
        return (
            <div>
                <h1>Your cart is empty</h1>
                <Link to="/menu">Go to the menu</Link>
            </div>
        );
    }

    const subtotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
    const tax = subtotal * TAX_RATE;
    const delivery = form.type === "delivery" ? DELIVERY_FEE : 0;

    return (
        <div>
            <h1>Your cart</h1>
            <ul>
                {cart.map((c) => (
                    <li key={c.id}>
                        {c.emoji} {c.name} × {c.quantity} = {money(c.price * c.quantity)}{" "}
                        <button onClick={() => removeFromCart(c.id)}>Remove</button>
                    </li>
                ))}
            </ul>

            <p>Subtotal: {money(subtotal)}</p>
            <p>Tax: {money(tax)}</p>
            <p>Delivery: {money(delivery)}</p>
            <h3>Total: {money(subtotal + tax + delivery)}</h3>

            <h2>Checkout</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
                <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
                <select name="type" value={form.type} onChange={handleChange}>
                    <option value="pickup">Pickup</option>
                    <option value="delivery">Delivery</option>
                </select>
                {form.type === "delivery" && (
                    <input name="address" placeholder="Delivery address" value={form.address} onChange={handleChange} required />
                )}
                <button type="submit">Place order</button>
            </form>
        </div>
    );
}

export default Cart;