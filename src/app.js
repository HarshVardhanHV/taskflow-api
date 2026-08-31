const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "TaskFlow API is running",
    });
});

module.exports = app;