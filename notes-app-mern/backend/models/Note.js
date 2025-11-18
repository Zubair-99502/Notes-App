// backend/models/Note.js

const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
    user: {
        // Yeh line zaroori hai: yeh Note ko User model se jorr deti hai
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    tags: {
        type: [String], // Array of strings for bonus features (optional)
        default: []
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Note', NoteSchema);