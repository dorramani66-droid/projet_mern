const express = require('express');
const router = express.Router();
const {
  getAllEvenements,
  getMesEvenements,
  getEvenementById,
  createEvenement,
  updateEvenement,
  deleteEvenement,
  inscrire,
  desinscrire
} = require('../controllers/evenementController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// À déclarer avant /:id, sinon Express prendrait « mes-evenements » pour un identifiant
router.get('/mes-evenements', protect, getMesEvenements);

// Routes publiques
router.get('/', getAllEvenements);
router.get('/:id', getEvenementById);

// Routes pour un membre connecté
router.post('/:id/inscription', protect, inscrire);
router.delete('/:id/inscription', protect, desinscrire);

// Routes réservées aux admins
router.post('/', protect, adminOnly, createEvenement);
router.put('/:id', protect, adminOnly, updateEvenement);
router.delete('/:id', protect, adminOnly, deleteEvenement);

module.exports = router;
