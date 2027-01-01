const express = require('express');

const app = express();
const authMiddleware = require('./middleware/authMiddleware');
const roleMiddleware = require('./middleware/roleMiddleware');
app.use(express.json());

// Stockage temporaire des joueurs
let joueurs = [];

app.get('/', (req, res) => {
    res.send('Equipe Service is running');
});

// Afficher tous les joueurs
app.get('/joueurs', authMiddleware, (req, res) => {
    res.json(joueurs);
});

// Afficher tous les joueurs
app.get('/joueurs', authMiddleware, (req, res) => {
    res.json(joueurs);
});

// Ajouter un joueur
app.post('/joueurs', authMiddleware, roleMiddleware('admin'), (req, res) => {    const newJoueur = {
        id: joueurs.length + 1,
        nom: req.body.nom,
        prenom: req.body.prenom,
        age: req.body.age,
        poste: req.body.poste
    };

    joueurs.push(newJoueur);

    res.status(201).json({
        message: 'Joueur ajouté avec succès',
        joueur: newJoueur
    });
});

// Modifier un joueur
app.put('/joueurs/:id', authMiddleware, roleMiddleware('admin'), (req, res) => {
    const id = parseInt(req.params.id);

    const joueur = joueurs.find(j => j.id === id);

    if (!joueur) {
        return res.status(404).json({
            message: 'Joueur introuvable'
        });
    }

    joueur.nom = req.body.nom;
    joueur.prenom = req.body.prenom;
    joueur.age = req.body.age;
    joueur.poste = req.body.poste;

    res.json({
        message: 'Joueur modifié avec succès',
        joueur
    });
});

// Supprimer un joueur
app.delete('/joueurs/:id', authMiddleware, roleMiddleware('admin'), (req, res) => {
    const id = parseInt(req.params.id);

    const index = joueurs.findIndex(j => j.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Joueur introuvable'
        });
    }

    joueurs.splice(index, 1);

    res.json({
        message: 'Joueur supprimé avec succès'
    });
});

app.listen(3002, () => {
    console.log('Equipe Service running on port 3002');
});