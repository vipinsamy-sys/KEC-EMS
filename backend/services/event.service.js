const prisma = require("../db/prismaClient");
const httpError = require("../utils/httpError");

const MAX_VOLUNTEERS_PER_EVENT = 5;

async function listApprovedEvents({ when, clubId }) {
    const now = new Date();
    const where = {};

    if (clubId) where.club_id = Number(clubId);
    if (when === "upcoming") where.date_time = { gte: now };
    if (when === "past") where.date_time = { lt: now };

    return prisma.event.findMany({
        where,
        include: { club: true },
        orderBy: { date_time: "asc" },
    });
}

async function createEventRequest({ title, description, venue, dateTime, clubId, facultyId }) {
    return prisma.eventRequest.create({
        data: {
            title,
            description,
            venue,
            date_time: new Date(dateTime),
            club_id: clubId,
            created_by: facultyId,
        },
    });
}

async function listEventRequests(clubId, status = "pending") {
    return prisma.eventRequest.findMany({ where: { club_id: clubId, status } });
}

async function approveEventRequest(requestId) {
    const request = await prisma.eventRequest.findUnique({ where: { id: requestId } });
    if (!request) throw httpError(404, "Event request not found");
    if (request.status !== "pending") throw httpError(400, "Event request already processed");

    const event = await prisma.event.create({
        data: {
            title: request.title,
            description: request.description,
            venue: request.venue,
            date_time: request.date_time,
            club_id: request.club_id,
            created_by: request.created_by,
        },
    });

    await prisma.eventRequest.update({
        where: { id: requestId },
        data: { status: "approved" },
    });

    return event;
}

async function rejectEventRequest(requestId) {
    const request = await prisma.eventRequest.findUnique({ where: { id: requestId } });
    if (!request) throw httpError(404, "Event request not found");
    if (request.status !== "pending") throw httpError(400, "Event request already processed");

    return prisma.eventRequest.update({
        where: { id: requestId },
        data: { status: "rejected" },
    });
}

async function assignVolunteer({ eventId, userId, assignedByFacultyId, assignedByUserId }) {
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) throw httpError(404, "Event not found");

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw httpError(404, "User not found");
    if (user.club_id !== event.club_id) throw httpError(400, "User does not belong to this event's club");

    const existing = await prisma.eventVolunteer.findUnique({
        where: { event_id_user_id: { event_id: eventId, user_id: userId } },
    });
    if (existing) throw httpError(400, "User is already assigned as a volunteer for this event");

    const currentCount = await prisma.eventVolunteer.count({ where: { event_id: eventId } });
    if (currentCount >= MAX_VOLUNTEERS_PER_EVENT) {
        throw httpError(400, `Event already has the maximum of ${MAX_VOLUNTEERS_PER_EVENT} volunteers`);
    }

    if (user.role !== "volunteer") {
        await prisma.user.update({ where: { id: userId }, data: { role: "volunteer" } });
    }

    return prisma.eventVolunteer.create({
        data: {
            event_id: eventId,
            user_id: userId,
            assigned_by_faculty_id: assignedByFacultyId || null,
            assigned_by_user_id: assignedByUserId || null,
        },
    });
}

module.exports = {
    listApprovedEvents,
    createEventRequest,
    listEventRequests,
    approveEventRequest,
    rejectEventRequest,
    assignVolunteer,
    MAX_VOLUNTEERS_PER_EVENT,
};
