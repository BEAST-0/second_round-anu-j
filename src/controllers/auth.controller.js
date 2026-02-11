const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const pool = require('../config/db');

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    checkExist = await pool.query('SELECT id FROM users WHERE email = $1', [email]);

    if (checkExist.rows.length) {
      return res.status(400).json({ message: 'Email already existed' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1,$2) RETURNING id, email',
      [email, hashedPassword],
    );

    res.status(201).json({ message: 'User register successfully', data: user.rows[0] });
  } catch (error) {
    res.status(400).json({ message: `Failed to register user: ${error.message}` });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const checkExist = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (!checkExist.rows.length) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const user = checkExist.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES,
    });

    res.json({ message: 'Login successfull', token });
  } catch (error) {
    res.status(400).json({ message: `Failed to login user: ${error.message}` });
  }
};
