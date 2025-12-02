const express = require('express');
const Board = require('../models/Board');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all user boards
router.get('/', auth, async (req, res) => {
  try {
    const boards = await Board.find({ owner: req.userId });
    res.json(boards);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create board
router.post('/', auth, async (req, res) => {
  try {
    const { title } = req.body;
    const board = new Board({ title, owner: req.userId });
    await board.save();
    res.status(201).json(board);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get board with tasks
router.get('/:id', auth, async (req, res) => {
  try {
    const board = await Board.findOne({ _id: req.params.id, owner: req.userId });
    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }

    const tasks = await Task.find({ board: req.params.id }).sort({ order: 1 });
    res.json({ board, tasks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update board
router.put('/:id', auth, async (req, res) => {
  try {
    const { title } = req.body;
    const board = await Board.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
      { title },
      { new: true }
    );
    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }
    res.json(board);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete board
router.delete('/:id', auth, async (req, res) => {
  try {
    const board = await Board.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }
    await Task.deleteMany({ board: req.params.id });
    res.json({ message: 'Board deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
