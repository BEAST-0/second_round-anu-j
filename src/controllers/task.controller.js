const pool = require('../config/db');

exports.createTask = async (req, res) => {
  try {
    const { title, description, status, project, assignedTo } = req.body;

    const result = await pool.query(
      'INSERT INTO task (title, description, status, project, assignedTo) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, status, project, assignedTo],
    );

    res.status(201).json({ message: 'Project created successfully', data: result.rows[0] });
  } catch (error) {
    res.status(400).json({ message: `Failed to create project: ${error.message}` });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;

    const result = await pool.query(
      'UPDATE task SET status = COALESCE($1, status) WHERE id = $2 RETURNING * ',
      [status, id],
    );

    res.status(201).json({ message: 'Project created successfully', data: result.rows[0] });
  } catch (error) {
    res.status(400).json({ message: `Failed to create project: ${error.message}` });
  }
};

exports.findAll = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query(
      'SELECT t.* from task t join projects p on p.id = t.project where p.id = $1',
      [id],
    );

    res.status(201).json({ message: 'Task fetched successfully', data: result.rows });
  } catch (error) {
    res.status(400).json({ message: `Failed to create project: ${error.message}` });
  }
};

exports.analytics = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      `SELECT COUNT(t.id) FILTER (WHERE t.status = 'todo') AS todo ,
       COUNT(t.id) FILTER (WHERE t.status = 'in-progress') AS in_progress ,
        COUNT(t.id) FILTER (WHERE t.status = 'done') AS  done
         from task t
          join projects p on p.id = t.project
          where p.id = $1`,
      [id],
    );

    const data = {
      todo: result.rows[0].todo,
      inProgress: result.rows[0].in_progress,
      done: result.rows[0].done,
    };

    res.status(201).json({
      message: 'Analytics fetched successfully',
      data,
    });
  } catch (error) {
    res.status(400).json({ message: `Failed to create project: ${error.message}` });
  }
};
