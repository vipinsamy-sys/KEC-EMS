/**
 * @swagger
 * /clubs:
 *   get:
 *     summary: List all clubs
 *     responses:
 *       200:
 *         description: List of clubs
 *
 * /clubs/{id}:
 *   get:
 *     summary: Get a single club by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Club details
 *       404:
 *         description: Club not found
 */
router.get("/", asyncHandler(getClubs));
router.get("/:id", asyncHandler(getClubById));