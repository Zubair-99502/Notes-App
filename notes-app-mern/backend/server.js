// backend/server.js

require('dotenv').config(); // .env file se variables load karega
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(cors()); // CORS enable karna
app.use(express.json()); // JSON data ko parse karne ke liye

// Database Connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(err => {
    console.error('MongoDB Connection Failed:', err.message);
    process.exit(1); // Agar connection fail ho toh exit kar do
  });

// Basic Route (Check karne ke liye)
app.get('/', (req, res) => {
  res.send('Notes App API is running...');
});

// Server Start
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Visit: http://localhost:${PORT}`);
});

// backend/server.js

// ... (Baaki code jahan aapne database connection kiya tha) ...

// Routes Import karna
const authRoutes = require('./routes/auth');

// Routes use karna
app.use('/api/auth', authRoutes); 
// Ab saare Auth routes /api/auth se shuru honge, maslan: /api/auth/signup

// Server Start ...

// backend/server.js

// ... (existing imports and auth route definition)

// Notes Routes Import karna
const notesRoutes = require('./routes/notes');

// Routes use karna
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes); // <-- Yeh line add karein

// Server Start ...