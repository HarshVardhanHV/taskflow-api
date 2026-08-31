const Task = require("../models/taskModel");

const createTask = async (req, res) => {
    try {
        const { title, description, status, categoryId } = req.body;

        const task = await Task.createTask(
            title,
            description,
            status,
            categoryId,
            req.user.id
        );

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task,
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const getTasks = async (req, res) => {
    try {

        const { status, category } = req.query;

        const tasks = await Task.getTasks(
            req.user.id,
            status,
            category
        );

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

const getTaskById = async (req, res) => {
    try {
        const task = await Task.getTaskById(
            req.params.id,
            req.user.id
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            task
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
};