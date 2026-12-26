const mongoose = require('mongoose');

const avisSchema = new mongoose.Schema(
  {
    note: {
      type: Number,
      required: [true, 'La note est obligatoire'],
      min: [1, 'La note minimale est 1'],
      max: [5, 'La note maximale est 5']
    },
    commentaire: {
      type: String,
      required: [true, 'Le commentaire est obligatoire'],
      trim: true
    },
    // Relation 1:N : un membre écrit plusieurs avis
    auteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'auteur est obligatoire"]
    },
    // Relation 1:N : un événement reçoit plusieurs avis
    evenement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Evenement',
      required: [true, "L'événement est obligatoire"]
    }
  },
  { timestamps: true }
);

// Un seul avis par membre et par événement : vérifié dans le contrôleur
module.exports = mongoose.model('Avis', avisSchema);
