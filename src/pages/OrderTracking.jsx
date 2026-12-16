import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOrder, getOrders } from "../api/api";
import { money, capitalize } from "../utils/format";

function OrderTracking() {
  const { orderId } = useParams();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setOrders(orderId ? [await getOrder(orderId)] : await getOrders());
        setError("");
      } catch (err) {
        setError(err.message);
      }
    }
    load();
    const timer = setInterval(load, 3000);
    return () => clearInterval(timer);
  }, [orderId]);

  if (error) return <p>{error}</p>;
  if (!orders) return <p>Loading orders...</p>;

  return (
    <div>
      <h1>{orderId ? "Track your order" : "My orders"}</h1>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((o) => (
        <div key={o.id}>
          <h2><Link to={`/track/${o.id}`}>Order #{o.id}</Link>: {capitalize(o.status)}</h2>
          <ul>
            {o.items.map((i) => (
              <li key={i.menu_item_id}>{i.name} × {i.quantity}</li>
            ))}
          </ul>
          <p>{capitalize(o.type)} {o.address} · Total: {money(o.total)}</p>
        </div>
      ))}
    </div>
  );
}

export default OrderTracking;