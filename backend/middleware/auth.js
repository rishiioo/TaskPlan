// middleware/auth.js
// Authentication middleware

const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // Get auth header
  const authHeader = req.headers.authorization;

  // Check if bearer token exists
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      error: "Not authorized to access this route",
    });
  }

  // Get token from token Bearer token
  const token = authHeader.split(" ")[1];

  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: "Not authorized to access this route",
    });
  }
};