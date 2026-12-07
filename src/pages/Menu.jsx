import { useEffect, useState } from "react";
import { getMenu } from "../api/api";
import { CATEGORIES } from "../config";
import { capitalize } from "../utils/format";
import { useNotify } from "../context/NotificationContext";
import MenuItemCard from "../components/MenuItemCard";

function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const notify = useNotify();

  useEffect(() => {
    function loadMenu() {
      getMenu().then((data) => {
        setMenu(data);
        setLoading(false);
      });
    }

    loadMenu();                                   // load once now
    const timer = setInterval(loadMenu, 5000);    // then every 5 seconds
    return () => clearInterval(timer);            // stop when leaving the page
  }, []);

  function handleAdd(item) {
    notify(`${item.name} added to cart`);
  }

  if (loading) return <p>Loading menu...</p>;

  return (
    <div>
      <h1>Our Menu</h1>
      {CATEGORIES.map((category) => (
        <section key={category}>
          <h2>{capitalize(category)}</h2>
          <div className="menu-grid">
            {menu
              .filter((item) => item.category === category)
              .map((item) => (
                <MenuItemCard key={item.id} item={item} onAdd={handleAdd} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Menu;