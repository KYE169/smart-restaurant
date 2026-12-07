import { httpError } from "./errors.js";

export function requireLogin(req, res, next) {
    if (!req.session.user) throw httpError(401, "Please log in");
    next();
}

export function requireAdmin(req, res, next) {
    if (!req.session.user) throw httpError(401, "Please log in");
    if (req.session.user.role !== "admin") throw httpError(403, "Admins only");
    next();
}

// only owners of teh record gets to edit theirs and admin
export function checkOwner(req, ownerId) {
    const user = req.session.user;
    if (user.role !== "admin" && user.id !== ownerId) throw httpError(403, "Not allowed");
}