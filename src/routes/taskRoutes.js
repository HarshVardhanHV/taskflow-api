const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const validate = require("../middleware/validationMiddleware");

const { taskSchema } = require("../validators/taskSchema");
const taskController = require("../controllers/taskController");

router.post(
    "/",
    authMiddleware,
    validate(taskSchema),
    taskController.createTask
);

router.get(
    "/",
    authMiddleware,
    taskController.getTasks
);

router.get(
    "/:id",
    authMiddleware,
    taskController.getTaskById
);

module.exports = router;