const pool = require('../config/db');

exports.createProject = async (req, res) => {
  try {
    const user = req.user;
    const { name, description } = req.body;

    const result = await pool.query(
      'INSERT INTO projects (name, description, owner) VALUES ($1, $2, $3) RETURNING *',
      [name, description, user.id],
    );

    res.status(201).json({ message: 'Project created successfully', data: result.rows[0] });
  } catch (error) {
    res.status(400).json({ message: `Failed to create project: ${error.message}` });
  }
};

exports.findAll = async (req, res) => {
  try {
    const result = await pool.query('SELECT * from projects ORDER BY createdAt DESC');

    res.status(201).json({ message: 'Projects fetched successfully', data: result.rows });
  } catch (error) {
    res.status(400).json({ message: `Failed to create project: ${error.message}` });
  }
};

exports.findById = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query('SELECT * from projects WHERE id = $1', [id]);

    res.status(201).json({ message: 'Project fetched successfully', data: result.rows[0] });
  } catch (error) {
    res.status(400).json({ message: `Failed to create project: ${error.message}` });
  }
};
