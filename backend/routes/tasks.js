const express = require('express');
const { body } = require('express-validator');
const taskController = require('../controllers/taskController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);

router.post('/', [
  body('title').trim().isLength({ min: 1 }),
  body('description').optional().trim(),
  body('priority').isIn(['alta', 'media', 'baja'])
], taskController.createTask);

router.get('/', taskController.getTasks);

router.patch('/:id/status', [
  body('status').isIn(['por_hacer', 'en_progreso', 'completada'])
], taskController.updateTaskStatus);

router.delete('/:id', taskController.deleteTask);

module.exports = router;