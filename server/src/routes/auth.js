import { Router } from "express";
import bcrypt from "bcryptjs";
import db from "../db.js";
import { httpError, requireFields } from "../middleware/errors.js";
import { requireLogin } from "../middleware/auth.js";

const router = Router();

router.post("/register", async (req, res) => {
    requireFields(req.body, ["name", "email", "password"]);
    const { name, email, password, phone } = req.body;
    if (password.length < 6) throw httpError(400, "Password must be at least 6 characters");

    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.query(
        "INSERT INTO users (name, email, password_hash, phone) VALUES (?, ?, ?, ?)",
        [name, email, hash, phone || null]
    );
    req.session.user = { id: result.insertId, name, role: "customer" };
    res.status(201).json(req.session.user);
});

router.post("/login", async (req, res) => {
    requireFields(req.body, ["email", "password"]);
    const [[user]] = await db.query("SELECT * FROM users WHERE email = ?", [req.body.email]);
    if (!user || !(await bcrypt.compare(req.body.password, user.password_hash))) {
        throw httpError(401, "Wrong email or password");
    }
    req.session.user = { id: user.id, name: user.name, role: user.role };
    res.json(req.session.user);
});

router.post("/logout", (req, res) => {
    req.session.destroy(() => res.json({ message: "Logged out" }));
});

router.get("/me", requireLogin, (req, res) => res.json(req.session.user));

export default router;