const eventService = require("../services/event.service");
const httpError = require("../utils/httpError");

async function listUpcomingEvents(req, res) {
    const events = await eventService.listApprovedEvents({
        when: "upcoming",
        clubId: req.actingUser.club_id,
    });
    res.json({ events });
}

async function assignVolunteer(req, res) {
    const { eventId, userId } = req.body;
    if (!eventId || !userId) throw httpError(400, "eventId and userId are required");

    const assignment = await eventService.assignVolunteer({
        eventId: Number(eventId),
        userId: Number(userId),
        assignedByUserId: req.actingUser.id,
    });

    res.status(201).json({ message: "Volunteer assigned", assignment });
}

module.exports = { listUpcomingEvents, assignVolunteer };
