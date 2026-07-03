const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const { requireFaculty } = require("../middleware/identify");
const clubAdminController = require("../controllers/clubAdmin.controller");

const router = express.Router();

router.use(requireFaculty(["club_admin"]));

router.get("/event-requests", asyncHandler(clubAdminController.listEventRequests));
router.post("/event-requests/:id/approve", asyncHandler(clubAdminController.approveEventRequest));
router.post("/event-requests/:id/reject", asyncHandler(clubAdminController.rejectEventRequest));

router.put("/club", asyncHandler(clubAdminController.updateClubDetails));

module.exports = router;
