import seedMenu from "./data/seedMenu";
import { RESTAURANT, CATEGORIES } from "./config";
import { money, capitalize } from "./utils/format";
import { useEffect } from "react";
import { createReservation, getReservations, updateReservationStatus, resetDemoData } from "./api/api";


function App() {
  useEffect(() => {
    async function test() {
      await resetDemoData();
      const booking = await createReservation({
        name: "Test", date: "2026-12-20", time: "18:00", partySize: 4, eventType: "birthday",
      });
      console.log("New booking:", booking);
      await updateReservationStatus(booking.id, "confirmed");
      console.log("All bookings:", await getReservations());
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