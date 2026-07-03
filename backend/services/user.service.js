const prisma = require("../db/prismaClient");
const httpError = require("../utils/httpError");

const MAX_STUDENT_COORDINATORS = 3;

async function createJoinRequest({ name, rollno, email, year, password, clubId }) {
    const club = await prisma.club.findUnique({ where: { id: clubId } });
    if (!club) throw httpError(404, "Club not found");

    return prisma.clubJoinRequest.create({
        data: { name, rollno, email, year, password, club_id: clubId },
    });
}

async function listJoinRequests(clubId, status = "pending") {
    return prisma.clubJoinRequest.findMany({ where: { club_id: clubId, status } });
}

async function approveJoinRequest(requestId) {
    const request = await prisma.clubJoinRequest.findUnique({ where: { id: requestId } });
    if (!request) throw httpError(404, "Join request not found");
    if (request.status !== "pending") throw httpError(400, "Join request already processed");

    const user = await prisma.user.create({
        data: {
            name: request.name,
            rollno: request.rollno,
            email: request.email,
            year: request.year,
            password: request.password,
            club_id: request.club_id,
        },
    });

    await prisma.clubJoinRequest.update({
        where: { id: requestId },
        data: { status: "approved" },
    });

    return user;
}

async function rejectJoinRequest(requestId) {
    const request = await prisma.clubJoinRequest.findUnique({ where: { id: requestId } });
    if (!request) throw httpError(404, "Join request not found");
    if (request.status !== "pending") throw httpError(400, "Join request already processed");

    return prisma.clubJoinRequest.update({
        where: { id: requestId },
        data: { status: "rejected" },
    });
}

async function listMembers(clubId) {
    return prisma.user.findMany({ where: { club_id: clubId } });
}

async function promoteToStudentCoordinator(userId, clubId) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw httpError(404, "User not found");
    if (user.club_id !== clubId) throw httpError(400, "User does not belong to this club");

    if (user.role !== "student_coordinator") {
        const currentCount = await prisma.user.count({
            where: { club_id: clubId, role: "student_coordinator" },
        });
        if (currentCount >= MAX_STUDENT_COORDINATORS) {
            throw httpError(400, `Club already has the maximum of ${MAX_STUDENT_COORDINATORS} student coordinators`);
        }
    }

    return prisma.user.update({ where: { id: userId }, data: { role: "student_coordinator" } });
}

async function demoteToMember(userId, clubId) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw httpError(404, "User not found");
    if (user.club_id !== clubId) throw httpError(400, "User does not belong to this club");

    return prisma.user.update({ where: { id: userId }, data: { role: "member" } });
}

module.exports = {
    createJoinRequest,
    listJoinRequests,
    approveJoinRequest,
    rejectJoinRequest,
    listMembers,
    promoteToStudentCoordinator,
    demoteToMember,
    MAX_STUDENT_COORDINATORS,
};
