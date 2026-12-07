import seedMenu from "./data/seedMenu";
import { RESTAURANT, CATEGORIES } from "./config";
import { money, capitalize } from "./utils/format";
import { useEffect } from "react";
import { getMenu, createMenuItem, updateMenuItem, toggleAvailability, deleteMenuItem } from "./api/api";


function App() {
      useEffect(() => {
    async function test() {
      const added = await createMenuItem({
        name: "Test Fries", category: "starters", emoji: "🍟",
        description: "Just a test", ingredients: ["potato"],
        price: "6.50", dietary: ["vegan"], available: true, popular: false,
      });
      console.log("1. Added:", added);
      console.log("2. Toggled:", await toggleAvailability(added.id));
      console.log("3. Updated:", await updateMenuItem(added.id, { price: 7 }));
      await deleteMenuItem(added.id);
      const menu = await getMenu();
      console.log("4. Menu size after delete:", menu.length);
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