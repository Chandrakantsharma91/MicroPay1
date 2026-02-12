const mongoose = require("mongoose");
const { Schema } = mongoose;

const idempotencyKeySchema = new Schema(
  {
    key: String,
    userId: Schema.Types.ObjectId,
    endpoint: String,
    response: Object
  },
  {
    timestamps: true
  }
);

module.exports = idempotencyKeySchema;
