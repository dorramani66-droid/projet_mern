const express = require('express');
const router = express.Router();
const { getMaCarte, updateMaCarte, getAllCartes } = require('../controllers/carteController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes pour un membre connecté
router.get('/me', protect, getMaCarte);
router.put('/me', protect, updateMaCarte);

// Route réservée aux admins
router.get('/', protect, adminOnly, getAllCartes);

module.exports = router;
