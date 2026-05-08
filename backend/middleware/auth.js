
const jwt = require('jsonwebtoken');

function auth(requiredRole) {
    return (req, res, next) => {
        const token = req.headers['authorization']?.split(' ')[1]; // Expecting Bearer TOKEN
        if (!token) return res.status(403).json({ error: "No token" });

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
            if (requiredRole && decoded.role !== requiredRole) {
                return res.status(403).json({ error: "Forbidden" });
            }
            req.user = decoded;
            next();
        } catch (err) {
            res.status(401).json({ error: "Invalid token" });
        }
    };
}

module.exports = auth;
