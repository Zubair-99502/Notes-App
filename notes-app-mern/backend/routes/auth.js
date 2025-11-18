// backend/routes/auth.js

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // User model import kia

// --- 1. Signup (POST /api/auth/signup) ---
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // Check karein, agar user pehle se maujood hai
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        // Naya User instance banao
        user = new User({ username, email, password });

        // Password ko Hash (encrypt) karo
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        // Database mein save karo
        await user.save();

        // Response mein token (JWT) bana kar do
        const payload = { user: { id: user.id } };

        jwt.sign(
            payload,
            process.env.JWT_SECRET, // Yeh .env file se aayega
            { expiresIn: '5h' }, // 5 ghante ke liye token valid
            (err, token) => {
                if (err) throw err;
                res.json({ token, username: user.username });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// --- 2. Login (POST /api/auth/login) ---
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. User check karein
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        // 2. Password match karein
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        // 3. Agar sahi hai, toh token do
        const payload = { user: { id: user.id } };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token, username: user.username });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;