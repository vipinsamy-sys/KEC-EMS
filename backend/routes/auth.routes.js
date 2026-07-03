const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const authController = require("../controllers/auth.controller");

const router = express.Router();

router.post("/faculty/login", asyncHandler(authController.facultyLogin));
router.post("/club/login", asyncHandler(authController.clubLogin));
router.post("/club/join-request", asyncHandler(authController.joinRequest));

module.exports = router;
