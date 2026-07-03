const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const { requireFaculty } = require("../middleware/identify");
const facultyController = require("../controllers/faculty.controller");

const router = express.Router();

router.use(requireFaculty(["faculty", "club_admin"]));

router.get("/events", asyncHandler(facultyController.listEvents));
router.post("/events", asyncHandler(facultyController.createEventRequest));

router.get("/join-requests", asyncHandler(facultyController.listJoinRequests));
router.post("/join-requests/:id/approve", asyncHandler(facultyController.approveJoinRequest));
router.post("/join-requests/:id/reject", asyncHandler(facultyController.rejectJoinRequest));

router.get("/members", asyncHandler(facultyController.listMembers));
router.post("/members/promote", asyncHandler(facultyController.promoteStudentCoordinator));
router.post("/members/demote", asyncHandler(facultyController.demoteMember));

router.post("/volunteers/assign", asyncHandler(facultyController.assignVolunteer));

module.exports = router;
