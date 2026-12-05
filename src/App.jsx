import seedMenu from "./data/seedMenu";
import { RESTAURANT, CATEGORIES } from "./config";
import { money, capitalize } from "./utils/format";
import { useEffect } from "react";
import { getMenu } from "./api/api";

function App() {
    useEffect(() => {
    getMenu().then((menu) => console.log("Menu from fake API:", menu));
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