const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../model/usersModel");
const Wallet = require("../model/walletsModel");

/**
 * REGISTER USER (wallet created automatically)
 */
exports.registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    passwordHash,
    isActive: true
  });

  await Wallet.create({
    userId: user._id,
    balance: 0,
    currency: "INR"
  });

  return {
    message: "User registered successfully",
    userId: user._id
  };
};

/**
 * LOGIN USER
 */
exports.loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email });
  if (!user || !user.isActive) {
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  // 🔐 SAFETY CHECK (token bug fix)
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  // ✅ FIX: convert ObjectId → string
  const token = jwt.sign(
    {
      userId: user._id.toString(),
      email: user.email
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "24h"
    }
  );

  return {
    token
  };
};
