const  express  = require("express");
const User = require("../models/User.js");
const  { authMiddleware } = require ("../middleware/authMiddleware.js");
const  { allowRoles } = require("../middleware/roleMiddleware.js");

const router = express.Router();



router.get(
  "/",
  authMiddleware,
  allowRoles("admin"),
  async (req, res) => {
    const users = await User.find().select("-password");
    res.json(users);
  }
);



router.put(
  "/:id",
  authMiddleware,
  allowRoles("admin"),
  async (req, res) => {
    const { role, status } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role, status },
      { new: true }
    );

    res.json(user);
  }
);



router.delete(
  "/:id",
  authMiddleware,
  allowRoles("admin"),
  async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ msg: "User deleted" });
  }
);

module.exports =  router;