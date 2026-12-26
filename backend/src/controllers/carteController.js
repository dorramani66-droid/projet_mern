const CarteMembre = require('../models/carteMembreModel');

// GET /api/cartes/me
const getMaCarte = async (req, res) => {
  try {
    const carte = await CarteMembre.findOne({ user: req.user._id }).populate('user', 'name email');
    if (!carte) {
      return res.status(404).json({ message: 'Carte de membre non trouvée' });
    }
    res.status(200).json(carte);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/cartes/me
const updateMaCarte = async (req, res) => {
  try {
    // Seul le téléphone est modifiable : numero et user sont ignorés
    const { telephone } = req.body;
    if (telephone === undefined) {
      return res.status(400).json({ message: 'Le téléphone est requis' });
    }

    // On cherche avec le membre connecté : impossible de viser la carte d'un autre
    const carte = await CarteMembre.findOne({ user: req.user._id });
    if (!carte) {
      return res.status(404).json({ message: 'Carte de membre non trouvée' });
    }

    carte.telephone = telephone;
    await carte.save(); // vérifie les 8 chiffres
    await carte.populate('user', 'name email');

    res.status(200).json(carte);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// GET /api/cartes (admin)
const getAllCartes = async (req, res) => {
  try {
    const cartes = await CarteMembre.find().populate('user', 'name email role');
    res.status(200).json(cartes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMaCarte, updateMaCarte, getAllCartes };
