// backend/middleware/auth.js

const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // 1. Header se token nikalna
    const token = req.header('x-auth-token');

    // 2. Agar token nahi hai
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // 3. Token ko verify karna
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Agar token sahi hai, toh user ki ID ko request object mein daal do
        req.user = decoded.user;
        next(); // Agle middleware ya route function ki taraf jaao

    } catch (err) {
        // Agar token invalid hai
        res.status(401).json({ msg: 'Token is not valid' });
    }
};