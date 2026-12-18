
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Protected route
router.get("/dashboard", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Welcome to your Smart Study Planner Dashboard!",
        userId: req.user.id
    });
});

module.exports = router;
