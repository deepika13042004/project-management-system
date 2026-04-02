const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM pms.tasks ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to fetch tasks' });
  }
});

router.post('/', async (req, res) => {
  const { project_id, title, description, status, priority, due_date, assignee_id, progress, parent_task_id } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO pms.tasks(project_id, title, description, status, priority, due_date, assignee_id, progress, parent_task_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *',
      [project_id, title, description || '', status || 'todo', priority || 'Medium', due_date, assignee_id, progress || 0, parent_task_id || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to create task' });
  }
});

router.put('/:id', async (req, res) => {
  const taskId = req.params.id;
  const { status, priority, due_date, assignee_id, progress } = req.body;
  try {
    const result = await db.query(
      'UPDATE pms.tasks SET status = $1, priority = $2, due_date = $3, assignee_id = $4, progress = $5 WHERE id = $6 RETURNING *',
      [status, priority, due_date, assignee_id, progress, taskId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to update task' });
  }
});

module.exports = router;
