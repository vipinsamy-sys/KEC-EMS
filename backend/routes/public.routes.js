const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const publicController = require("../controllers/public.controller");

const router = express.Router();

router.get("/events", asyncHandler(publicController.listEvents));
router.get("/clubs", asyncHandler(publicController.listClubs));

module.exports = router;
