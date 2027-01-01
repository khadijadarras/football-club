const express = require('express');

const app = express();

const authMiddleware = require('./middleware/authMiddleware');
const roleMiddleware = require('./middleware/roleMiddleware');

app.use(express.json());

// Route principale
app.get('/', (req, res) => {
    res.send('Paiement Service is running');
});

// Stockage temporaire des paiements
let paiements = [
    {
        id: 1,
        joueurId: 1,
        montant: 500,
        statut: 'En attente'
    },
    {
        id: 2,
        joueurId: 2,
        montant: 700,
        statut: 'Payé'
    }
];


// Afficher les paiements
app.get('/paiements', authMiddleware, (req, res) => {

    if (req.user.role === 'admin') {
        return res.json(paiements);
    }

    const mesPaiements = paiements.filter(
        p => p.joueurId === req.user.id
    );

    res.json(mesPaiements);
});

// Modifier le statut d'un paiement
app.patch('/paiements/:id', authMiddleware, roleMiddleware('admin'), (req, res) => {

    const id = parseInt(req.params.id);

    const paiement = paiements.find(p => p.id === id);

    if (!paiement) {
        return res.status(404).json({
            message: 'Paiement introuvable'
        });
    }

    paiement.statut = 'Payé';

    res.json({
        message: 'Paiement marqué comme payé',
        paiement
    });
});

app.listen(3003, () => {
    console.log('Paiement Service running on port 3003');
});