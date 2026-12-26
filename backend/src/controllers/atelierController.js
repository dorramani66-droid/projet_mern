const Atelier = require('../models/atelierModel');
const Evenement = require('../models/evenementModel');

// GET /api/ateliers?evenement=ID (public)
const getAllAteliers = async (req, res) => {
  try {
    const { evenement } = req.query;

    // Sans ?evenement=, le filtre reste vide et on renvoie tous les ateliers
    const filtre = {};
    if (evenement) {
      filtre.evenement = evenement;
    }

    const ateliers = await Atelier.find(filtre).populate('evenement', 'titre date');
    res.status(200).json(ateliers);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ateliers/:id (public)
const getAtelierById = async (req, res) => {
  try {
    const atelier = await Atelier.findById(req.params.id).populate('evenement', 'titre date');
    if (!atelier) {
      return res.status(404).json({ message: 'Atelier non trouvé' });
    }
    res.status(200).json(atelier);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/ateliers (admin)
const createAtelier = async (req, res) => {
  try {
    const { titre, description, duree, evenement } = req.body;

    if (!evenement) {
      return res.status(400).json({ message: "L'événement est requis" });
    }
    // ref ne vérifie pas que l'événement existe : on le fait ici
    const evenementExiste = await Evenement.findById(evenement);
    if (!evenementExiste) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }

    const atelier = await Atelier.create({ titre, description, duree, evenement });
    res.status(201).json(atelier);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/ateliers/:id (admin)
const updateAtelier = async (req, res) => {
  try {
    const atelier = await Atelier.findById(req.params.id);
    if (!atelier) {
      return res.status(404).json({ message: 'Atelier non trouvé' });
    }

    // Un atelier reste attaché à son événement : on ne copie pas evenement
    atelier.titre = req.body.titre || atelier.titre;
    atelier.description = req.body.description || atelier.description;
    atelier.duree = req.body.duree || atelier.duree;

    await atelier.save();
    res.status(200).json(atelier);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/ateliers/:id (admin)
const deleteAtelier = async (req, res) => {
  try {
    const atelier = await Atelier.findByIdAndDelete(req.params.id);
    if (!atelier) {
      return res.status(404).json({ message: 'Atelier non trouvé' });
    }
    res.status(200).json({ message: 'Atelier supprimé' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllAteliers, getAtelierById, createAtelier, updateAtelier, deleteAtelier };
