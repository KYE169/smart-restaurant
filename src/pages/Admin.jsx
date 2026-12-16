import { useEffect, useState } from "react";
import {
  getDashboard, getOrders, updateOrderStatus, getReservations, updateReservationStatus,
  getMenu, createMenuItem, updateMenuItem, toggleAvailability, deleteMenuItem,
} from "../api/api";
import { ORDER_STATUSES, CATEGORIES } from "../config";
import { useNotify } from "../context/NotificationContext";
import { money } from "../utils/format";

const emptyDish = { name: "", category: "starters", price: "", description: "", ingredients: "", dietary: "" };

function Admin() {
  const notify = useNotify();
  const [counts, setCounts] = useState({});
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [dish, setDish] = useState(emptyDish);

  async function loadAll() {
    try {
      setCounts(await getDashboard());
      setOrders(await getOrders());
      setReservations(await getReservations());
      setMenu(await getMenu());
    } catch (err) {
      notify(err.message, "error");
    }
  }

  useEffect(() => {
    loadAll();
    const timer = setInterval(loadAll, 4000);
    return () => clearInterval(timer);
  }, []);

  // waits for a change to finish, then reloads everything
  async function run(change) {
    try {
      await change;
      notify("Saved");
      loadAll();
      return true;
    } catch (err) {
      notify(err.message, "error");
    }
  }

  function handleChange(e) {
    setDish({ ...dish, [e.target.name]: e.target.value });
  }

  function handleEdit(m) {
    setDish({ ...m, ingredients: m.ingredients.join(", "), dietary: m.dietary.join(",") });
  }

  async function handleSave(e) {
    e.preventDefault();
    const saved = await run(dish.id ? updateMenuItem(dish) : createMenuItem(dish));
    if (saved) setDish(emptyDish);
  }

  return (
    <div>
      <h1>Admin dashboard</h1>
      <p>
        {counts.activeOrders} active orders · {counts.reservations} reservations ·{" "}
        {counts.pendingEvents} events to approve · {counts.users} users
      </p>

      <h2>Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      <ul>
        {orders.map((o) => (
          <li key={o.id}>
            #{o.id} {o.customer} ({o.type}) {o.items.map((i) => `${i.quantity} × ${i.name}`).join(", ")}, {money(o.total)}{" "}
            <select value={o.status} onChange={(e) => run(updateOrderStatus(o.id, e.target.value))}>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </li>
        ))}
      </ul>

      <h2>Reservations</h2>
      {reservations.length === 0 && <p>No reservations yet.</p>}
      <ul>
        {reservations.map((r) => (
          <li key={r.id}>
            {r.customer}, {r.guests} guests, {r.date} {r.time.slice(0, 5)} ({r.type}) {r.notes}: {r.status}{" "}
            {r.status === "pending" && (
              <button onClick={() => run(updateReservationStatus(r.id, "confirmed"))}>Approve</button>
            )}
            {r.status !== "cancelled" && (
              <button onClick={() => run(updateReservationStatus(r.id, "cancelled"))}>Cancel</button>
            )}
          </li>
        ))}
      </ul>

      <h2>{dish.id ? `Edit ${dish.name}` : "Add a dish"}</h2>
      <form onSubmit={handleSave}>
        <input name="name" placeholder="Name" value={dish.name} onChange={handleChange} required />
        <select name="category" value={dish.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input name="price" type="number" step="0.01" placeholder="Price" value={dish.price} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={dish.description} onChange={handleChange} />
        <input name="ingredients" placeholder="Ingredients: rice, beans" value={dish.ingredients} onChange={handleChange} />
        <input name="dietary" placeholder="Dietary: vegan,gluten-free" value={dish.dietary} onChange={handleChange} />
        <button type="submit">Save</button>
        {dish.id && <button type="button" onClick={() => setDish(emptyDish)}>Stop editing</button>}
      </form>

      <h2>Menu</h2>
      <ul>
        {menu.map((m) => (
          <li key={m.id}>
            {m.name} {money(m.price)} {m.available ? "✅" : "❌ Sold out"}{" "}
            <button onClick={() => handleEdit(m)}>Edit</button>
            <button onClick={() => run(toggleAvailability(m.id))}>
              {m.available ? "Mark sold out" : "Mark available"}
            </button>
            <button onClick={() => run(deleteMenuItem(m.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;