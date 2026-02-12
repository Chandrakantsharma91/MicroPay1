const mongoose = require("mongoose");
const idempotencyKeySchema = require("../schema/idompotencykeys");

module.exports = mongoose.model("idompotencyKeys" , idempotencyKeySchema);