const express = require('express');
const router = express.Router();
const { getAllAvis, createAvis, updateAvis, deleteAvis } = require('../controllers/avisController');
const { protect } = require('../middlewares/authMiddleware');

// Route publique
router.get('/', getAllAvis);

// Routes pour un membre connecté.
// Pas de adminOnly : le contrôleur vérifie qui est l'auteur de l'avis
router.post('/', protect, createAvis);
router.put('/:id', protect, updateAvis);
router.delete('/:id', protect, deleteAvis);

module.exports = router;
