const eventService = require("../services/event.service");
const clubService = require("../services/club.service");

async function listEventRequests(req, res) {
    const requests = await eventService.listEventRequests(req.faculty.club_id);
    res.json({ requests });
}

async function approveEventRequest(req, res) {
    const requestId = Number(req.params.id);
    const event = await eventService.approveEventRequest(requestId);
    res.json({ message: "Event request approved and published", event });
}

async function rejectEventRequest(req, res) {
    const requestId = Number(req.params.id);
    const request = await eventService.rejectEventRequest(requestId);
    res.json({ message: "Event request rejected", request });
}

async function updateClubDetails(req, res) {
    const { description, bannerUrl } = req.body;
    const club = await clubService.updateClubDetails(req.faculty.club_id, { description, bannerUrl });
    res.json({ message: "Club details updated", club });
}

module.exports = { listEventRequests, approveEventRequest, rejectEventRequest, updateClubDetails };
