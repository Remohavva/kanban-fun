const express = require('express');
const Task = require('../models/Task');
const Board = require('../models/Board');
const auth = require('../middleware/auth');

const router = express.Router();

// Bulk reorder tasks (must be before /:id routes)
router.put('/reorder', auth, async (req, res) => {
  try {
    const { tasks } = req.body; // Array of { id, columnId, order }

    if (!Array.isArray(tasks) || tasks.length === 0) {
      return res.status(400).json({ error: 'Invalid tasks array' });
    }

    // Verify all tasks belong to user's board
    const taskIds = tasks.map(t => t.id);
    const existingTasks = await Task.find({ _id: { $in: taskIds }, createdBy: req.userId });
    
    if (existingTasks.length !== tasks.length) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    // Bulk update
    const bulkOps = tasks.map(t => ({
      updateOne: {
        filter: { _id: t.id },
        update: { columnId: t.columnId, order: t.order }
      }
    }));

    await Task.bulkWrite(bulkOps);
    res.json({ message: 'Tasks reordered' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create task
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, priority, tags, dueDate, columnId, order, board } = req.body;

    // Verify board ownership
    const boardDoc = await Board.findOne({ _id: board, owner: req.userId });
    if (!boardDoc) {
      return res.status(404).json({ error: 'Board not found' });
    }

    // Auto-assign order if not provided
    let taskOrder = order;
    if (taskOrder === undefined) {
      const maxOrderTask = await Task.findOne({ board, columnId }).sort({ order: -1 });
      taskOrder = maxOrderTask ? maxOrderTask.order + 1 : 0;
    }

    const task = new Task({
      title,
      description,
      priority,
      tags,
      dueDate,
      columnId,
      order: taskOrder,
      board,
      createdBy: req.userId
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update task
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, createdBy: req.userId });
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const { title, description, priority, tags, dueDate } = req.body;
    Object.assign(task, { title, description, priority, tags, dueDate });
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, createdBy: req.userId });
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
