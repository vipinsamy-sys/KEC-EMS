const httpError = require("../utils/httpError");

function requireSuperAdmin(req, res, next) {
    const adminKey = req.header("x-admin-key");
    if (!adminKey || adminKey !== process.env.SUPER_ADMIN_KEY) {
        throw httpError(401, "Invalid or missing super admin key");
    }
    next();
}

module.exports = requireSuperAdmin;