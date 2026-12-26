const mongoose = require('mongoose');

const carteMembreSchema = new mongoose.Schema(
  {
    numero: {
      type: String,
      required: [true, 'Le numéro de carte est obligatoire'],
      unique: true
    },
    dateAdhesion: {
      type: Date,
      default: Date.now // sans parenthèses : la fonction est appelée à chaque création
    },
    // Facultatif : le membre le remplit plus tard dans son profil
    telephone: {
      type: String,
      match: [/^\d{8}$/, 'Le téléphone doit contenir 8 chiffres']
    },
    // Relation 1:1 : unique empêche deux cartes pour le même membre
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Le membre est obligatoire'],
      unique: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('CarteMembre', carteMembreSchema);
