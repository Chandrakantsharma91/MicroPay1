const mongoose = require("mongoose");
const transactionSchema = require("../schema/transactions");

module.exports = mongoose.model("transactions" , transactionSchema);