import express from "express";
import session from "express-session";
import "dotenv/config";
import { errorHandler } from "./middleware/errors.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import menuRoutes from "./routes/menu.js";

const app = express();
app.use(express.json());
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }, // maxage is 1 day (24h)
    })
);

app.get("/api", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/menu", menuRoutes);

app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on http://localhost:${port}/api`));