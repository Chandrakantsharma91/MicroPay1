const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const User = require("../model/usersModel");

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId).select(
      "_id name email isActive createdAt"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      userId: user._id,
      name: user.name,
      email: user.email,
      isActive: user.isActive,
      createdAt: user.createdAt
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
