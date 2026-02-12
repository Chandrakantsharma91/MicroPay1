
const express = require("express");
const router = express.Router();

const walletService = require("../services/wallet.service");
const authMiddleware = require("../middlewares/auth.middleware");
const idempotencyMiddleware = require("../middlewares/idompotency.middleware");
const Wallet = require("../model/walletsModel");


// GET WALLET BALANCE (USED BY DASHBOARD REFRESH)
router.get(
  "/",
  authMiddleware,
  async (req, res) => {
    try {
      const userId = req.user.userId; // ✅ always from JWT

      const wallet = await Wallet.findOne({ userId });

      if (!wallet) {
        return res.status(404).json({
          message: "Wallet not found"
        });
      }

      res.status(200).json({
        balance: wallet.balance,
        currency: wallet.currency
      });
    } catch (err) {
      res.status(500).json({
        message: err.message
      });
    }
  }
);



// ADD FUNDS
router.post(
  "/add-funds",
  authMiddleware,              // 🔐 added
  idempotencyMiddleware,       // 🔁 added
  async (req, res) => {
    try {
      // 👇 keep existing logic, but prefer JWT userId
      const userId = req.user?.userId || req.body.userId;
      const { amount } = req.body;

      if (!userId || !amount) {
        return res.status(400).json({
          message: "userId and amount are required"
        });
      }

      const wallet = await walletService.updateBalance(
        userId,
        Number(amount),
        "ADD"
      );

      const response = {
        message: "Funds added successfully",
        balance: wallet.balance
      };

      // 🔁 store idempotent response if key exists
      if (req.idempotencyKey) {
        const IdempotencyKey = require("../model/idompotencyKeysModel");
        await IdempotencyKey.create({
          key: req.idempotencyKey,
          userId,
          endpoint: req.originalUrl,
          response
        });
      }

      res.status(200).json(response);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// DEDUCT FUNDS (NO idempotency)
router.post(
  "/deduct-funds",
  authMiddleware,              // 🔐 added
  idempotencyMiddleware,
  async (req, res) => {
    try {
      const userId = req.user?.userId || req.body.userId;
      const { amount } = req.body;

      if (!userId || !amount) {
        return res.status(400).json({
          message: "userId and amount are required"
        });
      }

      const wallet = await walletService.updateBalance(
        userId,
        Number(amount),
        "DEDUCT"
      );

      res.status(200).json({
        message: "Funds deducted successfully",
        balance: wallet.balance
      });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);


router.post(
  "/transfer",
  authMiddleware,
  idempotencyMiddleware,
  async (req, res) => {
    try {
      // ✅ sender ALWAYS from JWT
      const fromUserId = req.user.userId;

      // ✅ receiver provided by user
      const { toUserId, amount } = req.body;

      if (!toUserId || !amount) {
        return res.status(400).json({
          message: "toUserId and amount are required"
        });
      }

      if (Number(amount) <= 0) {
        return res.status(400).json({
          message: "Amount must be greater than 0"
        });
      }

      // ❌ prevent self-transfer
      if (fromUserId === toUserId) {
        return res.status(400).json({
          message: "Cannot transfer money to yourself"
        });
      }

      const result = await walletService.transferFunds(
        fromUserId,
        toUserId,
        Number(amount)
      );

      res.status(200).json({
        message: "Transfer successful",
        senderBalance: result.senderBalance,
        receiverBalance: result.receiverBalance
      });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);



module.exports = router;
