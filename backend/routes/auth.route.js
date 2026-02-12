const express = require("express");
const router = express.Router();

const authService = require("../services/auth.service");

/**
 * REGISTER USER
 * POST /auth/register
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const result = await authService.registerUser({
      name,
      email,
      password
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
});

/**
 * LOGIN USER
 * POST /auth/login
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await authService.loginUser({
      email,
      password
    });

    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
});

module.exports = router;
