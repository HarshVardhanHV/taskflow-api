const Joi = require("joi");

const taskSchema = Joi.object({
    title: Joi.string().min(3).max(255).required(),

    description: Joi.string().allow("").optional(),

    status: Joi.string()
        .valid("pending", "in_progress", "completed")
        .default("pending"),

    categoryId: Joi.number().integer().allow(null)
});

module.exports = {
    taskSchema,
};