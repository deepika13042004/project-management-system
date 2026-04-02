const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT p.*, 
        COUNT(t.id) AS tasks_count,
        SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) AS completed_tasks
      FROM pms.projects p
      LEFT JOIN pms.tasks t ON t.project_id = p.id
      GROUP BY p.id
      ORDER BY p.id
    `);
    res.json(result.rows.map(row => ({
      ...row,
      tasks_count: Number(row.tasks_count || 0),
      completed_tasks: Number(row.completed_tasks || 0),
      progress: row.tasks_count ? Math.round((Number(row.completed_tasks) / Number(row.tasks_count)) * 100) : 0
    })));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to fetch projects' });
  }
});

router.get('/:id', async (req, res) => {
  const projectId = req.params.id;
  try {
    const projectResult = await db.query('SELECT * FROM pms.projects WHERE id = $1', [projectId]);
    if (projectResult.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    const tasksResult = await db.query('SELECT * FROM pms.tasks WHERE project_id = $1 ORDER BY id', [projectId]);
    res.json({ project: projectResult.rows[0], tasks: tasksResult.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to fetch project details' });
  }
});

router.post('/', async (req, res) => {
  const { name, description, status, start_date, due_date, budget, actual_cost } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO pms.projects(name, description, status, start_date, due_date, budget, actual_cost) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [name, description, status || 'planning', start_date, due_date, budget || 0, actual_cost || 0]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to create project' });
  }
});

module.exports = router;
