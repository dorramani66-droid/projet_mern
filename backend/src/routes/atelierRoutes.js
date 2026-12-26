const express = require('express');
const router = express.Router();
const {
  getAllAteliers,
  getAtelierById,
  createAtelier,
  updateAtelier,
  deleteAtelier
} = require('../controllers/atelierController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes publiques
router.get('/', getAllAteliers);
router.get('/:id', getAtelierById);

// Routes réservées aux admins
router.post('/', protect, adminOnly, createAtelier);
router.put('/:id', protect, adminOnly, updateAtelier);
router.delete('/:id', protect, adminOnly, deleteAtelier);

module.exports = router;
