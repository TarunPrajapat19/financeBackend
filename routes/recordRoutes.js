const  express  = require("express");
const  {
  createRecord,
  getRecords,
  deleteRecord
}  = require( "../controllers/recordController.js");

const  { authMiddleware } = require( "../middleware/authMiddleware.js");
const  { allowRoles } = require("../middleware/roleMiddleware.js");
const { getSummary }  = require("../services/analyticsService.js");

const router = express.Router();

router.post("/", authMiddleware, allowRoles("admin"), createRecord);

router.get("/", authMiddleware, allowRoles("analyst", "admin"), getRecords);

router.delete("/:id", authMiddleware, allowRoles("admin"), deleteRecord);

router.get("/summary", authMiddleware, allowRoles("analyst", "admin"), async (req, res) => {
  const data = await getSummary();
  res.json(data);
});

module.exports = router;