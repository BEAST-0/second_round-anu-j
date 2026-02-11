const router = require('express').Router();
const { createTask, updateTask, findAll, analytics } = require('../controllers/task.controller');
const authValidation = require('../middleware/auth.middleware');

router.post('/task', authValidation, createTask);
router.patch('/task/:id/status', authValidation, updateTask);
router.get('/projects/:id/task', findAll);
router.get('/projects/:id/analytics', analytics);

module.exports = router;
