const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Vérifie le jeton JWT et range l'utilisateur connecté dans req.user
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
  }

  try {
    const token = authHeader.split(' ')[1]; // "Bearer abc" -> "abc"
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // On relit l'utilisateur en base : son rôle est ainsi toujours à jour
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'Non autorisé, utilisateur introuvable' });
    }

    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Votre session a expiré, veuillez vous reconnecter' });
    }
    return res.status(401).json({ message: 'Non autorisé, token invalide' });
  }
};

// À placer après protect : laisse passer uniquement les admins
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Accès refusé : droits administrateur requis' });
};

module.exports = { protect, adminOnly };
