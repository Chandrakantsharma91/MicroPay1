const connectDB = require("./app");

const User = require("./model/usersModel");
const Wallet = require("./model/walletsModel");
const Transaction = require("./model/transactionsModel");
const IdempotencyKey = require("./model/idompotencyKeysModel");

async function test() {
  await connectDB();

  // 1️⃣ Create user
  const user = await User.create({
    name: "Test User",
    email: "test@example.com",
    passwordHash: "hashed_password"
  });
  console.log("User created:", user._id);

  // 2️⃣ Create wallet
  const wallet = await Wallet.create({
    userId: user._id,
    balance: 100,
    currency: "USD"
  });
  console.log("Wallet created:", wallet._id);

  // 3️⃣ Create transaction
  const tx = await Transaction.create({
    transactionId: "tx_001",
    type: "ADD_FUNDS",
    amount: 100,
    status: "SUCCESS",
    toUserId: user._id
  });
  console.log("Transaction created:", tx._id);

  // 4️⃣ Create idempotency key
  const key = await IdempotencyKey.create({
    key: "idem_001",
    userId: user._id,
    endpoint: "/wallet/add",
    response: { success: true }
  });
  console.log("IdempotencyKey created:", key._id);

  process.exit(0);
}

test();
