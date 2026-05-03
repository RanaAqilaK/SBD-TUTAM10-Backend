const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const Todo = require('../models/Todo');

// CREATE
router.post('/', authenticateToken, async (req, res) => {
    try {
        const newTodo = new Todo({
        task: req.body.task,
        userId: req.user.id
        });
        const todo = await newTodo.save();
        res.json({ success: true, todo });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

// READ
router.get('/', authenticateToken, async (req, res) => {
    try {
        const todos = await Todo.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json({ success: true, todos });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

// DELETE
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) return res.status(404).json({ success: false, message: 'Task tidak ditemukan' });
        if (todo.userId.toString() !== req.user.id) return res.status(401).json({ success: false, message: 'Bukan milik Anda' });

        await todo.deleteOne();
        res.json({ success: true, message: 'Berhasil dihapus' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;