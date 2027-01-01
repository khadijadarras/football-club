const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const express = require('express');
const bcrypt = require('bcrypt');

const router = express.Router();

// Stockage temporaire pour les tests
const users = [];

// Inscription
router.post('/register', async (req, res) => {

    const { nom, email, motDePasse, role } = req.body;

    const hashedPassword = await bcrypt.hash(motDePasse, 10);

    const newUser = {
        id: users.length + 1,
        nom,
        email,
        motDePasse: hashedPassword,
        role
    };

    users.push(newUser);

    res.status(201).json({
        message: 'Inscription réussie',
        user: {
        id: newUser.id,
        nom: newUser.nom,
        email: newUser.email,
        role: newUser.role
    }
    });

});


const jwt = require('jsonwebtoken');

// Connexion
router.post('/login', async (req, res) => {

    const { email, motDePasse } = req.body;

    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(401).json({
            message: 'Email incorrect'
        });
    }

    const isMatch = await bcrypt.compare(
        motDePasse,
        user.motDePasse
    );

    if (!isMatch) {
        return res.status(401).json({
            message: 'Mot de passe incorrect'
        });
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        'secret123',
        { expiresIn: '1h' }
    );

    res.json({
        message: 'Connexion réussie',
        token
    });

});

// Route protégée pour tester JWT
router.get('/test-protected', authMiddleware, (req, res) => {

    res.json({
        message: 'Accès autorisé',
        user: req.user
    });

});

// Route réservée à l'admin
router.get(
    '/test-admin',
    authMiddleware,
    roleMiddleware('admin'),
    (req, res) => {
        res.json({
            message: 'Bienvenue Admin'
        });
    }
);

module.exports = router;
