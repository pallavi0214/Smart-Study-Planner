const express = require("express");
const StudyTask = require("../model/studyTask");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ADD STUDY TASK
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const { subject, topic, date } = req.body;
if (
    !subject || !subject.trim() ||
    !topic || !topic.trim() ||
    !date
) {
    return res.status(400).json({
        message: "Subject, topic and date are required"
    });
}

if (isNaN(Date.parse(date))) {
    return res.status(400).json({
        message: "Please enter a valid date"
    });
}
        const newTask = await StudyTask.create({
            user: req.user.id,
            subject,
            topic,
            date
        });

        res.status(201).json({
            message: "Study task added successfully",
            task: newTask
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add study task",
            error: error.message
        });
    }
});

// GET ALL STUDY TASKS
router.get("/all", authMiddleware, async (req, res) => {
    try {
        const tasks = await StudyTask.find({
            user: req.user.id
        });

        res.status(200).json({
            message: "Study tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch study tasks",
            error: error.message
        });
    }
});

// MARK STUDY TASK AS COMPLETED
router.put("/complete/:id", authMiddleware, async (req, res) => {
    try {
        const task = await StudyTask.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                completed: true
            },
            { returnDocument: "after" }
        );

        if (!task) {
            return res.status(404).json({
                message: "Study task not found"
            });
        }

        res.status(200).json({
            message: "Study task marked as completed",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update study task",
            error: error.message
        });
    }
});

// DELETE STUDY TASK
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const task = await StudyTask.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Study task not found"
            });
        }

        res.status(200).json({
            message: "Study task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete study task",
            error: error.message
        });
    }
});


// UPDATE STUDY TASK DETAILS
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const { subject, topic, date } = req.body;
        if (!subject || !subject.trim() || !topic || !topic.trim() || !date) {
    return res.status(400).json({
        message: "Subject, topic and date are required"
    });
}

if (isNaN(Date.parse(date))) {
    return res.status(400).json({
        message: "Please enter a valid date"
    });
}

        const task = await StudyTask.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                subject,
                topic,
                date
            },
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Study task not found"
            });
        }

        res.status(200).json({
            message: "Study task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update study task",
            error: error.message
        });
    }
});
// GET COMPLETED OR PENDING TASKS
router.get("/filter", authMiddleware, async (req, res) => {
    try {
        const { completed } = req.query;

        const tasks = await StudyTask.find({
            user: req.user.id,
            completed: completed === "true"
        });

        res.status(200).json({
            message: "Filtered study tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to filter study tasks",
            error: error.message
        });
    }
});
// GET STUDY TASK STATISTICS
router.get("/stats", authMiddleware, async (req, res) => {
    try {
        const totalTasks = await StudyTask.countDocuments({
            user: req.user.id
        });

        const completedTasks = await StudyTask.countDocuments({
            user: req.user.id,
            completed: true
        });

        const pendingTasks = await StudyTask.countDocuments({
            user: req.user.id,
            completed: false
        });

        res.status(200).json({
            message: "Task statistics fetched successfully",
            totalTasks,
            completedTasks,
            pendingTasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch task statistics",
            error: error.message
        });
    }
});

// GET STUDY TASK BY ID
router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const task = await StudyTask.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Study task not found"
            });
        }

        res.status(200).json({
            message: "Study task fetched successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch study task",
            error: error.message
        });
    }
});
module.exports = router;
