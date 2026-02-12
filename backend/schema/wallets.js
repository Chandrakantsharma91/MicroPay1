const mongoose = require("mongoose");
const { Schema } = mongoose;

const walletSchema = new Schema(
  {
    userId: Schema.Types.ObjectId,
    balance: Number,
    currency: String
  },
  {
    timestamps: true
  }
);

module.exports = walletSchema;
