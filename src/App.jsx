import seedMenu from "./data/seedMenu";
import { RESTAURANT, CATEGORIES } from "./config";
import { money, capitalize } from "./utils/format";
import { useEffect } from "react";
import { createOrder, getOrders, updateOrderStatus } from "./api/api";


function App() {
        useEffect(() => {
    async function test() {
      const order = await createOrder({
        type: "delivery",
        customer: { name: "Test Customer", phone: "306-555-0100", address: "1 Test St" },
        items: [
          { id: 1, quantity: 5 },   // 2 × Crispy Calamari $13.50
          { id: 13, quantity: 1 },  // 1 × Fresh Lemonade $4.50
        ],
      });
      console.log("1. New order:", order);
      console.log("2. Status changed:", await updateOrderStatus(order.id, "preparing"));

      try {
        await updateOrderStatus(order.id, "flying");
      } catch (err) {
        console.log("3. Expected error:", err.message);
      }

      console.log("4. All orders:", await getOrders());
    }
    test();
  }, []);

  return (
    <div className="container">
      <h1>🌾 {RESTAURANT.name}</h1>
      <p className="muted">{RESTAURANT.hours}</p>

      {CATEGORIES.map((category) => (
        <section key={category}>
          <h2>{capitalize(category)}</h2>
          <ul>
            {seedMenu
              .filter((item) => item.category === category)
              .map((item) => (
                <li key={item.id}>
                  {item.emoji} {item.name} - {money(item.price)}
                  {item.dietary.includes("vegan") && " 🌱"}
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default App;