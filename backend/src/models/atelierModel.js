const mongoose = require('mongoose');

const atelierSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'La description est obligatoire'],
      trim: true
    },
    // Durée en minutes
    duree: {
      type: Number,
      required: [true, 'La durée est obligatoire'],
      min: [1, "La durée doit être d'au moins 1 minute"]
    },
    // Relation 1:N : la référence est rangée du côté « plusieurs »
    evenement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Evenement',
      required: [true, "L'événement est obligatoire"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Atelier', atelierSchema);
