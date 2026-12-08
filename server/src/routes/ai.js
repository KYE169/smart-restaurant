import { Router } from "express";
import db from "../db.js";
import { requireFields } from "../middleware/errors.js";

const router = Router();

// AI Menu Assistant: { "message": "vegan dessert under $10" }
router.post("/chat", async (req, res) => {
    requireFields(req.body, ["message"]);
    const text = req.body.message.toLowerCase();
    const [menu] = await db.query("SELECT name, category, dietary, price FROM menu_items WHERE available = TRUE");

    let results = menu;
    for (const c of ["starters", "mains", "desserts", "beverages"]) {
        if (text.includes(c.slice(0, -1))) results = results.filter((m) => m.category === c);
    }
    for (const d of ["vegetarian", "vegan", "gluten-free", "dairy-free"]) {
        if (text.includes(d)) results = results.filter((m) => (m.dietary || "").includes(d));
    }
    const max = text.match(/under \$?(\d+)/);
    if (max) results = results.filter((m) => Number(m.price) <= Number(max[1]));

    let reply = "Try asking something like: vegan dessert under $10";
    if (results.length === 0) reply = "Sorry, nothing on the menu matches that.";
    else if (results.length < menu.length) reply = "Try: " + results.map((m) => `${m.name} ($${m.price})`).join(", ");

    res.json({ reply });
});

export default router;