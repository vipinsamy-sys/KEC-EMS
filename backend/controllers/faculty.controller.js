const eventService = require("../services/event.service");
const userService = require("../services/user.service");
const httpError = require("../utils/httpError");

async function listEvents(req, res) {
    const { when } = req.query;
    const events = await eventService.listApprovedEvents({ when, clubId: req.faculty.club_id });
    res.json({ events });
}

async function createEventRequest(req, res) {
    const { title, description, venue, dateTime } = req.body;
    if (!title || !description || !venue || !dateTime) {
        throw httpError(400, "title, description, venue, and dateTime are required");
    }

    const request = await eventService.createEventRequest({
        title,
        description,
        venue,
        dateTime,
        clubId: req.faculty.club_id,
        facultyId: req.faculty.id,
    });

    res.status(201).json({ message: "Event request submitted for club admin approval", request });
}

async function listJoinRequests(req, res) {
    const requests = await userService.listJoinRequests(req.faculty.club_id);
    res.json({ requests });
}

async function approveJoinRequest(req, res) {
    const requestId = Number(req.params.id);
    const user = await userService.approveJoinRequest(requestId);
    res.json({ message: "Join request approved", user });
}

async function rejectJoinRequest(req, res) {
    const requestId = Number(req.params.id);
    const request = await userService.rejectJoinRequest(requestId);
    res.json({ message: "Join request rejected", request });
}

async function listMembers(req, res) {
    const members = await userService.listMembers(req.faculty.club_id);
    res.json({ members });
}

async function promoteStudentCoordinator(req, res) {
    const { userId } = req.body;
    if (!userId) throw httpError(400, "userId is required");

    const user = await userService.promoteToStudentCoordinator(Number(userId), req.faculty.club_id);
    res.json({ message: "User promoted to student coordinator", user });
}

async function demoteMember(req, res) {
    const { userId } = req.body;
    if (!userId) throw httpError(400, "userId is required");

    const user = await userService.demoteToMember(Number(userId), req.faculty.club_id);
    res.json({ message: "User demoted to member", user });
}

async function assignVolunteer(req, res) {
    const { eventId, userId } = req.body;
    if (!eventId || !userId) throw httpError(400, "eventId and userId are required");

    const assignment = await eventService.assignVolunteer({
        eventId: Number(eventId),
        userId: Number(userId),
        assignedByFacultyId: req.faculty.id,
    });

    res.status(201).json({ message: "Volunteer assigned", assignment });
}

module.exports = {
    listEvents,
    createEventRequest,
    listJoinRequests,
    approveJoinRequest,
    rejectJoinRequest,
    listMembers,
    promoteStudentCoordinator,
    demoteMember,
    assignVolunteer,
};
