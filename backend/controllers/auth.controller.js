const facultyService = require("../services/faculty.service");
const userService = require("../services/user.service");
const httpError = require("../utils/httpError");

// Single endpoint for Super Admin, Faculty, and Club Admin.
// Super Admin credentials live in .env, not the DB.
async function facultyLogin(req, res) {
    const { email, password } = req.body;
    if (!email || !password) throw httpError(400, "email and password are required");

    if (email === process.env.SUPER_ADMIN_EMAIL && password === process.env.SUPER_ADMIN_PASSWORD) {
        return res.json({
            message: "Login successful",
            user: { role: "super_admin", email },
        });
    }

    const faculty = await facultyService.verifyFacultyLogin(email, password);

    res.json({
        message: "Login successful",
        user: {
            id: faculty.id,
            name: faculty.name,
            email: faculty.email,
            role: faculty.role,
            club_id: faculty.club_id,
        },
    });
}

// Single endpoint for Club Student Coordinator, Volunteer, and plain approved Member.
async function clubLogin(req, res) {
    const { identifier, password } = req.body;
    if (!identifier || !password) throw httpError(400, "identifier and password are required");

    const user = await facultyService.verifyUserLogin(identifier, password);

    res.json({
        message: "Login successful",
        user: {
            id: user.id,
            name: user.name,
            rollno: user.rollno,
            email: user.email,
            role: user.role,
            club_id: user.club_id,
        },
    });
}

// "New member" flow - not a login, submits a request for faculty approval.
async function joinRequest(req, res) {
    const { name, rollno, email, year, password, clubId } = req.body;
    if (!name || !rollno || !email || !year || !password || !clubId) {
        throw httpError(400, "name, rollno, email, year, password, and clubId are required");
    }

    const request = await userService.createJoinRequest({
        name,
        rollno,
        email,
        year,
        password,
        clubId: Number(clubId),
    });

    res.status(201).json({ message: "Join request submitted", request });
}

module.exports = { facultyLogin, clubLogin, joinRequest };
