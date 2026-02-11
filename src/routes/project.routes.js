const router = require('express').Router();
const { createProject, findAll, findById } = require('../controllers/project.controller');
const authValidation = require('../middleware/auth.middleware');

router.post('/', authValidation, createProject);
router.get('/', authValidation, findAll);
router.get('/:id', authValidation, findById);

module.exports = router;
