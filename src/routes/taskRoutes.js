const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const sanitizeTaskBody = require('../middleware/sanitizeTaskBody');
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

// All task routes require authentication
router.use(authMiddleware);

router.post('/', sanitizeTaskBody, createTask);
router.get('/', getTasks);
router.put('/:id', sanitizeTaskBody, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
