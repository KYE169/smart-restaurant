export function httpError(status, message) {
    const err = new Error(message);
    err.status = status;
    return err;

}

export function requireFields(body = {}, fields) {
    const missing = fields.filler((f) => body[f] === undefined || body[f] === "");
    if (missing.length > 0) throw httpError(400, `Missing fields: ${missing.join(", ")}`);
}

const MYSQL_ERRORS = {
    ER_DUP_ENTRY: [409, "That already exists"],
    ER_ROW_IS_REFERENCED_2: [409, "It is used by other records"],
    ER_NO_REFERENCED_ROW_2: [400, "A linked record does not exist"],
    WARN_DATA_TRUNCATED: [400, "Invalid value for a field"],
};


export function errorHandler(err, req, res, next) {
    if (MYSQL_ERRORS[err.code]) [err.status, err.message] = MYSQL_ERRORS[err.code];
    const status = err.status || 500;
    if (status === 500) console.error(err);
    res.status(status).json({ error: status === 500 ? "Server error" : err.message });
}