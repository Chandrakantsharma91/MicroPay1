const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    // 1️⃣ Read Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Authorization header missing"
      });
    }

    // 2️⃣ Ensure correct format: "Bearer <token>"
    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({
        message: "Authorization header format must be: Bearer <token>"
      });
    }

    const token = parts[1];

    // 3️⃣ Ensure JWT_SECRET exists
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not defined");
      return res.status(500).json({
        message: "Server configuration error"
      });
    }

    // 4️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5️⃣ Attach user info to request
    req.user = {
      userId: decoded.userId,
      email: decoded.email
    };

    // 6️⃣ Continue request
    next();
  } catch (err) {
    console.error("JWT ERROR:", err.message); // 👈 helps debugging
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};
