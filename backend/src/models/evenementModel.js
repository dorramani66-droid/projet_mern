const mongoose = require('mongoose');

const evenementSchema = new mongoose.Schema(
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
    date: {
      type: Date,
      required: [true, 'La date est obligatoire']
    },
    lieu: {
      type: String,
      required: [true, 'Le lieu est obligatoire'],
      trim: true
    },
    capacite: {
      type: Number,
      required: [true, 'La capacité est obligatoire'],
      min: [1, 'La capacité doit être au moins de 1 place']
    },
    // Relation 1:N : un admin crée plusieurs événements
    createur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Le créateur est obligatoire']
    },
    // Relation N:N : un événement a plusieurs participants,
    // et un membre participe à plusieurs événements
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Evenement', evenementSchema);
