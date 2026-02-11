const express = require('express');
const authRoutes = require('./routes/auth.routes');
const projectRoutes = require('./routes/project.routes');
const taskRoutes = require('./routes/task.routes');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/project', projectRoutes);
app.use('/api/', taskRoutes);

module.exports = app;
