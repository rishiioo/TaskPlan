// routes/authRoutes.js
// Authentication routes

const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// @route   POST /api/auth/signup
// @access  Public
router.post("/signup", authController.signup);

// @route   POST /api/auth/login
// @access  Public
router.post("/login", authController.login);

// @route   GET /api/auth/me
// @access  Private
router.get("/me", authController.getMe);

module.exports = router;