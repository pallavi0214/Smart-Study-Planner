
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studyRoutes = require("./routes/studyRoutes");
const taskRoutes = require("./routes/taskRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Smart Study Planner API is running!");
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/study", studyRoutes);
app.use("/api/tasks", taskRoutes);


// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
};

startServer();
