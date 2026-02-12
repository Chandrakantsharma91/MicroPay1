const mongoose = require("mongoose");
const { Schema } = mongoose;

const transactionSchema = new Schema(
  {
    transactionId: String,
    type: String,

    fromUserId: Schema.Types.ObjectId,
    toUserId: Schema.Types.ObjectId,

    amount: Number,
    status: String,
    failureReason: String
  },
  {
    timestamps: true
  }
);

module.exports = transactionSchema;
