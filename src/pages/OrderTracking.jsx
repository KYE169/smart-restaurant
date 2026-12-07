import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrder } from "../api/api";
import { money, capitalize } from "../utils/format";

function OrderTracking() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!orderId) return;
    function load() {
      getOrder(orderId).then(setOrder);
    }
    load();
    const timer = setInterval(load, 3000);
    return () => clearInterval(timer);
  }, [orderId]);

  if (!orderId) return <h1>Place an order to track it here.</h1>;
  if (!order) return <p>Loading order...</p>;

  return (
    <div>
      <h1>Order #{order.id}</h1>
      <h2>Status: {capitalize(order.status)}</h2>
      <ul>
        {order.items.map((i) => (
          <li key={i.id}>{i.name} × {i.quantity}</li>
        ))}
      </ul>
      <p>Total: {money(order.total)}</p>
    </div>
  );
}

export default OrderTracking;