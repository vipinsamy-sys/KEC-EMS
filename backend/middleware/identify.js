const prisma = require("../db/prismaClient");
const asyncHandler = require("./asyncHandler");
const httpError = require("../utils/httpError");

// TEMPORARY: until JWT is added, protected routes identify the caller via
// the "x-faculty-id" or "x-user-id" header instead of a token.
// This is not secure and is only meant for Phase 1 development/testing.

const requireFaculty = (allowedRoles) =>
    asyncHandler(async (req, res, next) => {
        const facultyId = Number(req.header("x-faculty-id"));
        if (!facultyId) throw httpError(401, "Missing x-faculty-id header");

        const faculty = await prisma.faculty.findUnique({ where: { id: facultyId } });
        if (!faculty) throw httpError(401, "Invalid faculty id");

        if (allowedRoles && !allowedRoles.includes(faculty.role)) {
            throw httpError(403, "Not authorized for this action");
        }

        req.faculty = faculty;
        next();
    });

const requireUser = (allowedRoles) =>
    asyncHandler(async (req, res, next) => {
        const userId = Number(req.header("x-user-id"));
        if (!userId) throw httpError(401, "Missing x-user-id header");

        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) throw httpError(401, "Invalid user id");

        if (allowedRoles && !allowedRoles.includes(user.role)) {
            throw httpError(403, "Not authorized for this action");
        }

        req.actingUser = user;
        next();
    });

module.exports = { requireFaculty, requireUser };
