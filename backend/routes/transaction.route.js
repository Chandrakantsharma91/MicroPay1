const express = require("express");
const router = express.Router();
const Transaction = require("../model/transactionsModel");
const authMiddleware = require("../middlewares/auth.middleware");

// GET TRANSACTIONS (AUTH BASED)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    const transactions = await Transaction.find({
      $or: [
        { fromUserId: userId },
        { toUserId: userId }
      ]
    }).sort({ createdAt: -1 });

    res.status(200).json(transactions);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
