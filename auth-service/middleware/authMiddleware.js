
const jwt = require('jsonwebtoken');

// Vérification du token
const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Token manquant'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, 'secret123');

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Token invalide'
        });
    }
};

module.exports = authMiddleware;
