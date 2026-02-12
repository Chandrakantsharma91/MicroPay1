const Wallet = require("../model/walletsModel");
const Transaction = require("../model/transactionsModel");

// =====================
// ADD / DEDUCT (EXISTING)
// =====================
exports.updateBalance = async (userId, amount, action) => {
  if (!userId) {
    throw new Error("UserId is required");
  }

  if (!amount || amount <= 0) {
    throw new Error("Amount must be greater than 0");
  }

  let query = { userId };
  let update;

  if (action === "ADD") {
    update = { $inc: { balance: amount } };
  } else if (action === "DEDUCT") {
    query.balance = { $gte: amount };
    update = { $inc: { balance: -amount } };
  } else {
    throw new Error("Invalid action");
  }

  const wallet = await Wallet.findOneAndUpdate(
    query,
    update,
    { new: true }
  );

  if (!wallet) {
    throw new Error(
      action === "ADD" ? "Wallet not found" : "Insufficient balance"
    );
  }

  await Transaction.create({
    transactionId: `tx_${Date.now()}`,
    type: action === "ADD" ? "ADD_FUNDS" : "DEDUCT_FUNDS",
    fromUserId: action === "DEDUCT" ? userId : null,
    toUserId: action === "ADD" ? userId : null,
    amount,
    status: "SUCCESS"
  });

  return wallet;
};

// =====================
// TRANSFER FUNDS (NEW)
// =====================
exports.transferFunds = async (fromUserId, toUserId, amount) => {
  if (!fromUserId || !toUserId) {
    throw new Error("Invalid users");
  }

  if (fromUserId.toString() === toUserId.toString()) {
    throw new Error("Cannot transfer to self");
  }

  if (amount <= 0) {
    throw new Error("Amount must be greater than 0");
  }

  // 1️⃣ Deduct from sender
  const senderWallet = await Wallet.findOneAndUpdate(
    { userId: fromUserId, balance: { $gte: amount } },
    { $inc: { balance: -amount } },
    { new: true }
  );

  if (!senderWallet) {
    throw new Error("Insufficient balance or sender wallet not found");
  }

  // 2️⃣ Add to receiver
  const receiverWallet = await Wallet.findOneAndUpdate(
    { userId: toUserId },
    { $inc: { balance: amount } },
    { new: true }
  );

  if (!receiverWallet) {
    throw new Error("Receiver wallet not found");
  }

  // 3️⃣ ✅ CREATE TRANSACTION RECORD
  await Transaction.create({
    transactionId: `tx_${Date.now()}`,
    type: "TRANSFER",
    fromUserId,
    toUserId,
    amount,
    status: "SUCCESS"
  });

  return {
    senderBalance: senderWallet.balance,
    receiverBalance: receiverWallet.balance
  };
};
