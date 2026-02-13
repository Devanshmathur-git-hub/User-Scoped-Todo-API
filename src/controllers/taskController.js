const Task = require('../models/Task');

/**
 * POST /tasks - Create a task. Owner is set from req.user.id only (never from body).
 */
const createTask = async (req, res) => {
  try {
    const { title, description, isCompleted } = req.body;
    const task = await Task.create({
      title: title || 'Untitled Task',
      description: description || '',
      isCompleted: isCompleted === true,
      owner: req.user.id,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message || 'Bad request' });
  }
};

/**
 * GET /tasks - Return only tasks belonging to the authenticated user.
 */
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

/**
 * PUT /tasks/:id - Update task only if it belongs to the authenticated user.
 * 404 if task not found, 403 if not owner.
 */
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }
    if (task.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden. You do not own this task.' });
    }

    const { title, description, isCompleted } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (typeof isCompleted === 'boolean') task.isCompleted = isCompleted;

    await task.save();
    res.json(task);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ message: 'Task not found.' });
    }
    res.status(400).json({ message: err.message || 'Bad request' });
  }
};

/**
 * DELETE /tasks/:id - Delete task only if it belongs to the authenticated user.
 * 404 if task not found, 403 if not owner.
 */
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }
    if (task.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden. You do not own this task.' });
    }
    await Task.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ message: 'Task not found.' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
