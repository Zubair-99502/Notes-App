// backend/routes/notes.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Auth Middleware import kia
const Note = require('../models/Note');

// 1. GET /api/notes - Get all user notes (Protected)
router.get('/', auth, async (req, res) => {
    try {
        // Sirf woh notes lao jo is logged-in user ki ID se match karte hain
        const notes = await Note.find({ user: req.user.id }).sort({ date: -1 });
        res.json(notes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 2. POST /api/notes - Add new note (Protected)
router.post('/', auth, async (req, res) => {
    const { title, content } = req.body;
    
    try {
        const newNote = new Note({
            title,
            content,
            user: req.user.id // Middleware se mili user ID
        });

        const note = await newNote.save();
        res.json(note); // Naya note wapis bhejo
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 3. PATCH /api/notes/:id - Update note (Protected)
router.patch('/:id', auth, async (req, res) => {
    const { title, content } = req.body;

    try {
        let note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ msg: 'Note not found' });

        // Check karo, kya note is user ka hai?
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        // Update karna
        note = await Note.findByIdAndUpdate(
            req.params.id,
            { $set: { title, content } },
            { new: true } // New: true se updated document wapis milta hai
        );

        res.json(note);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 4. DELETE /api/notes/:id - Delete note (Protected)
router.delete('/:id', auth, async (req, res) => {
    try {
        let note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ msg: 'Note not found' });

        // Check karo, kya note is user ka hai?
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await Note.findByIdAndDelete(req.params.id);

        res.json({ msg: 'Note removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;