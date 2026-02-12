const mongoose = require("mongoose");
const walletSchema = require("../schema/wallets");

module.exports = mongoose.model("wallet" , walletSchema);