const Avis = require('../models/avisModel');
const Evenement = require('../models/evenementModel');

// GET /api/avis?evenement=ID (public)
const getAllAvis = async (req, res) => {
  try {
    const { evenement } = req.query;

    // Sans ?evenement=, le filtre reste vide et on renvoie tous les avis
    const filtre = {};
    if (evenement) {
      filtre.evenement = evenement;
    }

    // Route publique : le nom de l'auteur, pas son email
    const avis = await Avis.find(filtre).populate('auteur', 'name');
    res.status(200).json(avis);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/avis (connecté)
const createAvis = async (req, res) => {
  try {
    // auteur n'est pas lu ici : il vient du jeton
    const { note, commentaire, evenement } = req.body;

    if (!evenement) {
      return res.status(400).json({ message: "L'événement est requis" });
    }
    const evenementTrouve = await Evenement.findById(evenement);
    if (!evenementTrouve) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }

    const estInscrit = evenementTrouve.participants.some(
      (id) => id.toString() === req.user._id.toString()
    );
    if (!estInscrit) {
      return res.status(403).json({ message: 'Inscrivez-vous à cet événement pour donner un avis' });
    }

    const avisExiste = await Avis.findOne({ auteur: req.user._id, evenement: evenementTrouve._id });
    if (avisExiste) {
      return res.status(409).json({ message: 'Vous avez déjà donné un avis sur cet événement' });
    }

    const avis = await Avis.create({ note, commentaire, evenement, auteur: req.user._id });
    await avis.populate('auteur', 'name');

    res.status(201).json(avis);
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

// PUT /api/avis/:id (auteur)
const updateAvis = async (req, res) => {
  try {
    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }
    // Même un admin ne réécrit pas l'avis d'un autre
    if (avis.auteur.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Vous n'êtes pas l'auteur de cet avis" });
    }

    avis.note = req.body.note || avis.note;
    avis.commentaire = req.body.commentaire || avis.commentaire;

    await avis.save();
    await avis.populate('auteur', 'name');

    res.status(200).json(avis);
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

// DELETE /api/avis/:id (auteur ou admin)
const deleteAvis = async (req, res) => {
  try {
    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }
    // Refusé seulement si on n'est ni l'auteur, ni admin
    if (avis.auteur.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Vous ne pouvez pas supprimer cet avis' });
    }

    await Avis.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Avis supprimé' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllAvis, createAvis, updateAvis, deleteAvis };
