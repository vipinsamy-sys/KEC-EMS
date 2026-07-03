const modelMap = {
    faculty: "faculty",
    club: "club",
    user: "user",
    "club-join-request": "clubJoinRequest",
    "event-request": "eventRequest",
    event: "event",
    "event-volunteer": "eventVolunteer",
};

const excludedFields = {
    faculty: ["password"],
    user: ["password"],
    "club-join-request": ["password"],
};

module.exports = { modelMap, excludedFields };