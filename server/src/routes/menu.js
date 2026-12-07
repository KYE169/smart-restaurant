import { Router } from "express";
import db from "../db.js";
import { httpError, requireFields } from "../middleware/errors.js";
import { requireAdmin } from "../middleware/auth.js";


const router = Router();


function checkMenuItem(body) {
    requireFields(body, ["name", "category", "price"]);
    if (!(Number(body.price) > 0)) {
        throw httpError(400, "Price must be a positive number");
    }
}


router.get("/", async (req, res) => {
    const { category } = req.query;
    const [items] = category ? await db.query("SELECT * FROM menu_items WHERE category = ?", [category]) : await db.query("SELECT * FROM menu_items");
    res.json(items);
});


router.get("/:id", async (req, res) => {
    const [[item]] = await db.query("SELECT * FROM menu_items WHERE id = ?", [req.params.id]);
    if (!item) throw httpError(404, "Menu item not found");
    res.json(item);
});

router.post("/", requireAdmin, async (req, res) => {
    checkMenuItem(req.body);
    const { name, category, description, ingredients, dietary, price } = req.body;
    const [result] = await db.query(
        "INSERT INTO menu_items (name, category, description, ingredients, dietary, price) VALUES (?, ?, ?, ?, ?, ?)",
        [name, category, description || "", ingredients || "", dietary || "", price]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
});

router.put("/:id", requireAdmin, async (req, res) => {
    checkMenuItem(req.body);
    const { name, category, description, ingredients, dietary, price } = req.body;
    const [result] = await db.query(
        "UPDATE menu_items SET name = ?, category = ?, description = ?, ingredients = ?, dietary = ?, price = ? WHERE id = ?",
        [name, category, description || "", ingredients || "", dietary || "", price, req.params.id]
    );
    if (result.affectedRows === 0) throw httpError(404, "Menu item not found");
    res.json({ message: "Menu item updated" });
});



router.patch("/:id/availability", requireAdmin, async (req, res) => {
    const [result] = await db.query("UPDATE menu_items SET available = NOT available WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) throw httpError(404, "Menu item not found");
    res.json({ message: "Availability changed" });
});

router.delete("/:id", requireAdmin, async (req, res) => {
    const [result] = await db.query("DELETE FROM menu_items WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) throw httpError(404, "Menu item not found");
    res.json({ message: "Menu item deleted" });
})

export default router;