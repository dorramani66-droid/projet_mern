const express = require('express');
const router = express.Router();
const {
  getUserProfile,
  updatePassword,
  getAllUsers,
  updateUserRole
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes pour un membre connecté
router.get('/profile', protect, getUserProfile);
router.put('/update-password', protect, updatePassword);

// Routes réservées aux admins
router.get('/', protect, adminOnly, getAllUsers);
router.put('/:id/role', protect, adminOnly, updateUserRole);

module.exports = router;
