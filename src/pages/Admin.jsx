import { useEffect, useState } from "react";
import {
  getOrders, updateOrderStatus, getMenu, toggleAvailability, deleteMenuItem,
  getReservations, updateReservationStatus, resetDemoData,
} from "../api/api";
import { ORDER_STATUSES, DEMO_ADMIN } from "../config";
import { useNotify } from "../context/NotificationContext";
import { money } from "../utils/format";

function Admin() {
  const notify = useNotify();
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [reservations, setReservations] = useState([]);

  function loadAll() {
    getOrders().then(setOrders);
    getMenu().then(setMenu);
    getReservations().then(setReservations);
  }

  useEffect(() => {
    if (!loggedIn) return;
    loadAll();
    const timer = setInterval(loadAll, 4000);
    return () => clearInterval(timer);
  }, [loggedIn]);

  function handleLogin(e) {
    e.preventDefault();
    if (password === DEMO_ADMIN.password) setLoggedIn(true);
    else notify("Wrong password", "error");
  }

  if (!loggedIn) {
    return (
      <form onSubmit={handleLogin}>
        <h1>Admin login</h1>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Log in</button>
      </form>
    );
  }

  return (
    <div>
      <h1>Admin dashboard</h1>
      <p>{orders.length} orders · {reservations.length} reservations</p>

      <h2>Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      <ul>
        {orders.map((o) => (
          <li key={o.id}>
            #{o.id} {o.customer.name} ({o.type}) {money(o.total)}{" "}
            <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value).then(loadAll)}>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </li>
        ))}
      </ul>

      <h2>Menu</h2>
      <ul>
        {menu.map((m) => (
          <li key={m.id}>
            {m.name} {m.available ? "✅" : "❌ Sold out"}{" "}
            <button onClick={() => toggleAvailability(m.id).then(loadAll)}>
              {m.available ? "Mark sold out" : "Mark available"}
            </button>
            <button onClick={() => deleteMenuItem(m.id).then(loadAll)}>Delete</button>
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
              <button onClick={() => updateReservationStatus(r.id, "confirmed").then(loadAll)}>Approve</button>
            )}
            {r.status !== "cancelled" && (
              <button onClick={() => updateReservationStatus(r.id, "cancelled").then(loadAll)}>Cancel</button>
            )}
          </li>
        ))}
      </ul>

      <button onClick={() => resetDemoData().then(loadAll)}>Reset demo data</button>
    </div>
  );
}

export default Admin;