const eventService = require("../services/event.service");
const clubService = require("../services/club.service");

async function listEvents(req, res) {
    const { when, clubId } = req.query;
    const events = await eventService.listApprovedEvents({ when, clubId });
    res.json({ events });
}

async function listClubs(req, res) {
    const clubs = await clubService.listClubs();
    res.json({ clubs });
}

module.exports = { listEvents, listClubs };
