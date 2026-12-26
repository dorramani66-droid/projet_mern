const Evenement = require('../models/evenementModel');
const Atelier = require('../models/atelierModel');
const Avis = require('../models/avisModel');

// Dit si un membre figure dans les participants.
// Deux ObjectId se comparent en texte : avec ===, ils seraient toujours différents.
const estInscrit = (evenement, userId) => {
  return evenement.participants.some((id) => id.toString() === userId.toString());
};

// GET /api/evenements (public)
const getAllEvenements = async (req, res) => {
  try {
    // Route publique : on montre les noms, jamais les emails
    const evenements = await Evenement.find()
      .populate('createur', 'name')
      .populate('participants', 'name')
      .sort({ date: 1 }); // 1 = de la date la plus ancienne à la plus lointaine
    res.status(200).json(evenements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/evenements/mes-evenements (connecté)
const getMesEvenements = async (req, res) => {
  try {
    // MongoDB cherche les événements dont le tableau participants contient cet _id
    const evenements = await Evenement.find({ participants: req.user._id })
      .populate('createur', 'name')
      .populate('participants', 'name')
      .sort({ date: 1 });
    res.status(200).json(evenements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/evenements/:id (public)
const getEvenementById = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id)
      .populate('createur', 'name')
      .populate('participants', 'name');
    if (!evenement) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }
    res.status(200).json(evenement);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/evenements (admin)
const createEvenement = async (req, res) => {
  try {
    const { titre, description, date, lieu, capacite } = req.body;

    // createur vient du jeton ; participants n'est pas lu, la liste commence vide
    const evenement = await Evenement.create({
      titre,
      description,
      date,
      lieu,
      capacite,
      createur: req.user._id
    });

    res.status(201).json(evenement);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/evenements/:id (admin)
const updateEvenement = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }

    // Champs autorisés seulement ; un champ absent garde son ancienne valeur
    evenement.titre = req.body.titre || evenement.titre;
    evenement.description = req.body.description || evenement.description;
    evenement.date = req.body.date || evenement.date;
    evenement.lieu = req.body.lieu || evenement.lieu;
    evenement.capacite = req.body.capacite || evenement.capacite;

    if (evenement.capacite < evenement.participants.length) {
      return res.status(400).json({ message: "La capacité est inférieure au nombre d'inscrits" });
    }

    await evenement.save();
    res.status(200).json(evenement);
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

// DELETE /api/evenements/:id (admin)
const deleteEvenement = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }

    // MongoDB ne supprime pas les documents liés tout seul.
    // L'événement part en dernier : en cas d'erreur, on peut relancer la suppression.
    await Atelier.deleteMany({ evenement: evenement._id });
    await Avis.deleteMany({ evenement: evenement._id });
    await Evenement.findByIdAndDelete(evenement._id);

    res.status(200).json({ message: 'Événement, ateliers et avis supprimés' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/evenements/:id/inscription (connecté)
const inscrire = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }
    if (estInscrit(evenement, req.user._id)) {
      return res.status(409).json({ message: 'Vous êtes déjà inscrit à cet événement' });
    }
    if (evenement.participants.length >= evenement.capacite) {
      return res.status(400).json({ message: 'Cet événement est complet' });
    }

    evenement.participants.push(req.user._id);
    await evenement.save();

    res.status(200).json({ message: 'Inscription réussie' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/evenements/:id/inscription (connecté)
const desinscrire = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }
    if (!estInscrit(evenement, req.user._id)) {
      return res.status(400).json({ message: "Vous n'êtes pas inscrit à cet événement" });
    }

    // On garde tous les participants sauf le membre connecté
    evenement.participants = evenement.participants.filter(
      (id) => id.toString() !== req.user._id.toString()
    );
    await evenement.save();

    res.status(200).json({ message: 'Désinscription réussie' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllEvenements,
  getMesEvenements,
  getEvenementById,
  createEvenement,
  updateEvenement,
  deleteEvenement,
  inscrire,
  desinscrire
};
