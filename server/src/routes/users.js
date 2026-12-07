import { Router } from "express";
import db from "../db.js";
import { httpError, requireFields } from "../middleware/errors.js";
import { requireLogin, requireAdmin, checkOwner } from "../middleware/auth.js";

const router = Router();
router.use(requireLogin);

const FIELDS = "id, name, email, phone, role";

router.get("/", requireAdmin, async (req, res) => {
    const [users] = await db.query(`SELECT ${FIELDS} FROM users`);
    res.json(users);
});

router.get("/:id", async (req, res) => {
    checkOwner(req, Number(req.params.id));
    const [[user]] = await db.query(`SELECT ${FIELDS} FROM users WHERE id = ?`, [req.params.id]);
    if (!user) throw httpError(404, "User not found");
    res.json(user);
});

router.put("/:id", async (req, res) => {
    checkOwner(req, Number(req.params.id));
    requireFields(req.body, ["name", "email"]);
    const { name, email, phone } = req.body;
    const [result] = await db.query(
        "UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?",
        [name, email, phone || null, req.params.id]
    );
    if (result.affectedRows === 0) throw httpError(404, "User not found");
    res.json({ message: "User updated" });
});

router.delete("/:id", async (req, res) => {
    checkOwner(req, Number(req.params.id));
    const [result] = await db.query("DELETE FROM users WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) throw httpError(404, "User not found");
    res.json({ message: "User deleted" });
});

export default router;