/**
 * @swagger
 * /events:
 *   get:
 *     summary: List events
 *     parameters:
 *       - in: query
 *         name: when
 *         schema:
 *           type: string
 *           enum: [upcoming, past]
 *         description: Defaults to upcoming
 *     responses:
 *       200:
 *         description: List of events
 */
router.get("/", asyncHandler(getEvents));