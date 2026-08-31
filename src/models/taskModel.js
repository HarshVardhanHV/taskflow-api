const pool = require("../config/db");

const createTask = async (title, description, status, categoryId, userId) => {
    const result = await pool.query(
        `INSERT INTO tasks (title, description, status, category_id, user_id)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [title, description, status, categoryId, userId]
    );

    return result.rows[0];
};

const getTasks = async (userId, status, category) => {
    let query = `
        SELECT *
        FROM tasks
        WHERE user_id = $1
    `;

    const values = [userId];
    let index = 2;

    if (status) {
        query += ` AND status = $${index}`;
        values.push(status);
        index++;
    }

    if (category) {
        query += ` AND category_id = $${index}`;
        values.push(category);
    }

    query += ` ORDER BY created_at DESC`;

    const result = await pool.query(query, values);

    return result.rows;
};

const getTaskById = async (taskId, userId) => {
    const result = await pool.query(
        `SELECT *
         FROM tasks
         WHERE id = $1 AND user_id = $2`,
        [taskId, userId]
    );

    return result.rows[0];
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
};