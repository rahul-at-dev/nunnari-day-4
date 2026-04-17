const express = require("express");
const router = express.Router();

const { login } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

// 🔐 Login route
router.post("/login", login);

// 🔒 Protected route
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to Dashboard 🎉",
    user: req.user
  });
});

module.exports = router;