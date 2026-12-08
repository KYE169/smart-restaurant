import { Router } from "express";
import db from "../db.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
router.use(requireAdmin);

router.get("/dashboard", async (req, res) => {
    const [[counts]] = await db.query(`
    SELECT
      (SELECT COUNT(*) FROM users) AS users,
      (SELECT COUNT(*) FROM menu_items) AS menuItems,
      (SELECT COUNT(*) FROM orders WHERE status IN ('received', 'preparing', 'ready')) AS activeOrders,
      (SELECT COUNT(*) FROM reservations WHERE status != 'cancelled') AS reservations,
      (SELECT COUNT(*) FROM reservations WHERE type != 'regular' AND status = 'pending') AS pendingEvents
  `);
    res.json(counts);
});

export default router;