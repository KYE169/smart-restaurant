import { Router } from "express";
import db from "../db.js";
import { httpError, requireFields } from "../middleware/errors.js";
import { requireLogin, requireAdmin, checkOwner } from "../middleware/auth.js";

const router = Router();
router.use(requireLogin);

// Restaurant rules
function checkBooking({ date, time, guests, type, notes }) {
    const when = new Date(`${date}T${time}`);
    if (isNaN(when)) throw httpError(400, "Invalid date or time");
    if (when < new Date()) throw httpError(400, "Reservation must be in the future");
    if (when.getDay() === 1) throw httpError(400, "We are closed on Mondays");
    if (time < "11:00" || time > "21:00") throw httpError(400, "Bookings are between 11:00 and 21:00");
    if (!Number.isInteger(guests) || guests < 1 || guests > 12) throw httpError(400, "Guests must be 1 to 12");
    if (type !== "regular" && !notes) throw httpError(400, "Events need notes (requirements)");
}

// Smallest table that fits and is not booked within 2 hours of this time
async function findFreeTable(date, time, guests, ignoreId = 0) {
    const [[table]] = await db.query(
        `SELECT id FROM restaurant_tables
     WHERE seats >= ?
       AND id NOT IN (
         SELECT table_id FROM reservations
         WHERE date = ? AND status != 'cancelled' AND id != ?
           AND ABS(TIME_TO_SEC(TIMEDIFF(time, ?))) < 7200
       )
     ORDER BY seats
     LIMIT 1`,
        [guests, date, ignoreId, time]
    );
    if (!table) throw httpError(409, "No table available at that time");
    return table.id;
}

async function findReservation(req) {
    const [[r]] = await db.query("SELECT * FROM reservations WHERE id = ?", [req.params.id]);
    if (!r) throw httpError(404, "Reservation not found");
    checkOwner(req, r.user_id);
    return r;
}

function readBody(body) {
    requireFields(body, ["date", "time", "guests"]);
    const { date, time, guests, type = "regular", notes = "" } = body;
    return { date, time, guests, type, notes };
}

// { "date": "2026-12-20", "time": "18:00", "guests": 4, "type": "birthday", "notes": "Cake at 7" }
router.post("/", async (req, res) => {
    const b = readBody(req.body);
    checkBooking(b);
    const tableId = await findFreeTable(b.date, b.time, b.guests);
    const status = b.type === "regular" ? "confirmed" : "pending"; // events wait for admin approval

    const [result] = await db.query(
        "INSERT INTO reservations (user_id, table_id, date, time, guests, type, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [req.session.user.id, tableId, b.date, b.time, b.guests, b.type, b.notes, status]
    );
    res.status(201).json({ id: result.insertId, tableId, status });
});

router.get("/", async (req, res) => {
    const { id, role } = req.session.user;
    const [rows] =
        role === "admin"
            ? await db.query("SELECT r.*, u.name AS customer FROM reservations r JOIN users u ON u.id = r.user_id ORDER BY date, time")
            : await db.query("SELECT * FROM reservations WHERE user_id = ? ORDER BY date, time", [id]);
    res.json(rows);
});

router.get("/:id", async (req, res) => {
    res.json(await findReservation(req));
});

router.put("/:id", async (req, res) => {
    const r = await findReservation(req);
    const b = readBody(req.body);
    checkBooking(b);
    const tableId = await findFreeTable(b.date, b.time, b.guests, r.id); // ignore its own old booking
    await db.query(
        "UPDATE reservations SET table_id = ?, date = ?, time = ?, guests = ?, type = ?, notes = ? WHERE id = ?",
        [tableId, b.date, b.time, b.guests, b.type, b.notes, r.id]
    );
    res.json({ message: "Reservation updated", tableId });
});

router.delete("/:id", async (req, res) => {
    const r = await findReservation(req);
    await db.query("UPDATE reservations SET status = 'cancelled' WHERE id = ?", [r.id]);
    res.json({ message: "Reservation cancelled" });
});

// Admin approves or cancels (events): { "status": "confirmed" }
router.patch("/:id/status", requireAdmin, async (req, res) => {
    requireFields(req.body, ["status"]);
    const [result] = await db.query("UPDATE reservations SET status = ? WHERE id = ?", [req.body.status, req.params.id]);
    if (result.affectedRows === 0) throw httpError(404, "Reservation not found");
    res.json({ message: "Status updated" });
});

export default router;