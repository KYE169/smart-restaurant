import { useEffect, useState } from "react";
import { getMenu } from "../api/api";
import { CATEGORIES } from "../config";
import { capitalize } from "../utils/format";
import { useNotify } from "../context/NotificationContext";
import MenuItemCard from "../components/MenuItemCard";
import MenuFilters from "../components/MenuFilters";
import { useCart } from "../context/CartContext";

function Menu() {
    const [menu, setMenu] = useState([]);
    const [loading, setLoading] = useState(true);
    const notify = useNotify();
    const { addToCart } = useCart();

    const [filters, setFilters] = useState({
        search: "",
        category: "all",
        dietary: "",
        maxPrice: "",
    });


    useEffect(() => {
        function loadMenu() {
            getMenu().then((data) => {
                setMenu(data);
                setLoading(false);
            })
            .catch((err) => notify(err.message, "error"));
        }

        loadMenu();                                   // load once now
        const timer = setInterval(loadMenu, 5000);    // then every 5 seconds
        return () => clearInterval(timer);
    }, []);

    function handleAdd(item) {
        notify(`${item.name} added to cart`);
        addToCart(item);
    }

    if (loading) return <p>Loading menu...</p>;

    const filtered = menu.filter(
        (item) =>
            item.name.toLowerCase().includes(filters.search.toLowerCase()) &&
            (filters.category === "all" || item.category === filters.category) &&
            (filters.dietary === "" || item.dietary.includes(filters.dietary)) &&
            (filters.maxPrice === "" || item.price <= Number(filters.maxPrice))
    );

    return (
        <div>
            <h1>Our Menu</h1>
            <MenuFilters filters={filters} setFilters={setFilters} />

            {filtered.length === 0 && <p>No dishes match your filters.</p>}

            {CATEGORIES.map((category) => {
                const items = filtered.filter((item) => item.category === category);
                if (items.length === 0) return null;

                return (
                    <section key={category}>
                        <h2>{capitalize(category)}</h2>
                        <div className="menu-grid">
                            {items.map((item) => (
                                <MenuItemCard key={item.id} item={item} onAdd={handleAdd} />
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}

export default Menu;