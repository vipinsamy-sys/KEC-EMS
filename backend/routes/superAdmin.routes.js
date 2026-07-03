const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const requireSuperAdmin = require("../middleware/requireSuperAdmin");
const superAdminController = require("../controllers/superAdmin.controller");

const router = express.Router();

router.use(requireSuperAdmin);

router.get("/:model", asyncHandler(superAdminController.list));
router.get("/:model/:id", asyncHandler(superAdminController.getOne));
router.post("/:model", asyncHandler(superAdminController.create));
router.put("/:model/:id", asyncHandler(superAdminController.update));
router.delete("/:model/:id", asyncHandler(superAdminController.remove));

module.exports = router;