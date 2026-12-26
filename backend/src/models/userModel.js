const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format d'email invalide"]
    },
    // Contient le hash bcrypt, jamais le mot de passe en clair.
    // La longueur du vrai mot de passe est donc vérifiée dans le contrôleur.
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire']
    },
    role: {
      type: String,
      enum: {
        values: ['user', 'admin'],
        message: "{VALUE} n'est pas un rôle autorisé"
      },
      default: 'user'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
