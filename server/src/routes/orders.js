import { Router } from "express";
import db from "../db.js";
import { httpError, requireFields } from "../middleware/errors.js";
import { requireLogin, requireAdmin, checkOwner } from "../middleware/auth.js";

const TAX_RATE = 0.05;
const DELIVERY_FEE = 4.99;
const router = Router();
router.use(requireLogin);

// Find order 
async function findOrder(req) {
    const [[order]] = await db.query("SELECT * FROM orders WHERE id = ?", [req.params.id]);
    if (!order) throw httpError(404, "Order not found");
    checkOwner(req, order.user_id);
    return order;
}

// Add an item, or change its quantity if it is already in the order
async function setItem(orderId, menuItemId, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        throw httpError(400, "Quantity must be a whole number from 1 to 20");
    }
    const [[item]] = await db.query("SELECT * FROM menu_items WHERE id = ?", [menuItemId]);
    if (!item || !item.available) throw httpError(400, `Menu item ${menuItemId} is not available`);

    await db.query(
        `INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE quantity = ?`,
        [orderId, menuItemId, quantity, item.price, quantity]
    );
}

// Order + its items + total
async function orderDetails(orderId) {
    const [[order]] = await db.query(
        "SELECT o.*, u.name AS customer FROM orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?",
        [orderId]
    );
    const [items] = await db.query(
        `SELECT oi.menu_item_id, m.name, oi.quantity, oi.price
     FROM order_items oi JOIN menu_items m ON m.id = oi.menu_item_id
     WHERE oi.order_id = ?`,
        [orderId]
    );
    const subtotal = items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);
    const delivery = order.type === "delivery" ? DELIVERY_FEE : 0;
    const total = Number((subtotal * (1 + TAX_RATE) + delivery).toFixed(2));
    return { ...order, items, total };
}

function mustBeEditable(order) {
    if (order.status !== "received") throw httpError(409, "This order can no longer be changed");
}

// Create: { "type": "pickup", "items": [{ "menuItemId": 1, "quantity": 2 }] }
router.post("/", async (req, res) => {
    requireFields(req.body, ["type", "items"]);
    const { type, items, address } = req.body;
    if (!Array.isArray(items) || items.length === 0) throw httpError(400, "Order needs at least one item");
    if (type === "delivery" && !address) throw httpError(400, "Delivery needs an address");

    const [result] = await db.query(
        "INSERT INTO orders (user_id, type, address) VALUES (?, ?, ?)",
        [req.session.user.id, type, address || null]
    );
    try {
        for (const i of items) await setItem(result.insertId, i.menuItemId, i.quantity);
    } catch (err) {
        await db.query("DELETE FROM orders WHERE id = ?", [result.insertId]); // undo the half-made order
        throw err;
    }
    res.status(201).json(await orderDetails(result.insertId));
});

// Customers see their own orders, admins see all
router.get("/", async (req, res) => {
    const { id, role } = req.session.user;
    const [orders] =
        role === "admin"
            ? await db.query("SELECT * FROM orders ORDER BY id DESC")
            : await db.query("SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC", [id]);
    res.json(await Promise.all(orders.map((o) => orderDetails(o.id))));
});

router.get("/:id", async (req, res) => {
    await findOrder(req);
    res.json(await orderDetails(req.params.id));
});

// Add an item or change its quantity: { "menuItemId": 3, "quantity": 1 }
router.post("/:id/items", async (req, res) => {
    const order = await findOrder(req);
    mustBeEditable(order);
    requireFields(req.body, ["menuItemId", "quantity"]);
    await setItem(order.id, req.body.menuItemId, req.body.quantity);
    res.json(await orderDetails(order.id));
});

router.delete("/:id/items/:menuItemId", async (req, res) => {
    const order = await findOrder(req);
    mustBeEditable(order);
    await db.query("DELETE FROM order_items WHERE order_id = ? AND menu_item_id = ?", [order.id, req.params.menuItemId]);
    res.json(await orderDetails(order.id));
});

// Admin moves the order along: { "status": "preparing" }
router.patch("/:id/status", requireAdmin, async (req, res) => {
    requireFields(req.body, ["status"]);
    const [result] = await db.query("UPDATE orders SET status = ? WHERE id = ?", [req.body.status, req.params.id]);
    if (result.affectedRows === 0) throw httpError(404, "Order not found");
    res.json({ message: "Status updated" });
});

// Customer cancels (only before the kitchen starts)
router.delete("/:id", async (req, res) => {
    const order = await findOrder(req);
    mustBeEditable(order);
    await db.query("UPDATE orders SET status = 'cancelled' WHERE id = ?", [order.id]);
    res.json({ message: "Order cancelled" });
});

export default router;