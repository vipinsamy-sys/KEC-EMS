const prisma = require("../db/prismaClient");
const httpError = require("../utils/httpError");

async function verifyFacultyLogin(email, password) {
    const faculty = await prisma.faculty.findUnique({ where: { email } });
    if (!faculty) throw httpError(400, "Invalid credentials");
    if (faculty.password !== password) throw httpError(400, "Invalid credentials");

    return faculty;
}

async function verifyUserLogin(identifier, password) {
    const user = await prisma.user.findFirst({
        where: { OR: [{ email: identifier }, { rollno: identifier }] },
    });
    if (!user) throw httpError(400, "Invalid credentials");
    if (user.password !== password) throw httpError(400, "Invalid credentials");

    return user;
}

module.exports = { verifyFacultyLogin, verifyUserLogin };
