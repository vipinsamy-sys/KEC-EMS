const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const { requireUser } = require("../middleware/identify");
const coordinatorController = require("../controllers/coordinator.controller");

const router = express.Router();

router.use(requireUser(["student_coordinator"]));

router.get("/events", asyncHandler(coordinatorController.listUpcomingEvents));
router.post("/volunteers/assign", asyncHandler(coordinatorController.assignVolunteer));

module.exports = router;
