const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://micropay-frontend-iwt1.onrender.com"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

const authRoutes = require("./routes/auth.route");
const walletRoutes = require("./routes/wallet.route");
const transactionRoutes = require("./routes/transaction.route");
const userRoutes = require("./routes/user.route");

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/wallet", walletRoutes);
app.use("/transactions", transactionRoutes);
app.use("/user", userRoutes);


module.exports = app;
