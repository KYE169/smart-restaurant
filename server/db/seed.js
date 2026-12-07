import bcrypt from "bcryptjs";
import db from "../src/db.js";

const adminHash = await bcrypt.hash("admin123", 10);
const customerHash = await bcrypt.hash("customer123", 10);

await db.query("DELETE FROM users");
await db.query(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin'), (?, ?, ?, 'customer')",
    ["Admin", "admin@prairietable.ca", adminHash, "Casey Customer", "customer@example.com", customerHash]
);

console.log("Seeded 2 users");
await db.end();