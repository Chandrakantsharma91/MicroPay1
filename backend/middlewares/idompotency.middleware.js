const IdempotencyKey = require("../middlewares/idompotency.middleware");

module.exports = async (req, res, next) => {
  try {
    const key = req.headers["idempotency-key"];

    // If client didn't send key, just continue
    if (!key) {
      return next();
    }

    // Check if this request was already processed
    const existing = await IdempotencyKey.findOne({
      key,
      userId: req.user.userId,
      endpoint: req.originalUrl
    });

    if (existing) {
      // Return the SAME response as before
      return res.status(200).json(existing.response);
    }

    // Attach key for later saving
    req.idempotencyKey = key;
    next();
  } catch (err) {
    next(err);
  }
};
