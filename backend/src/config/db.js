const mongoose = require('mongoose');

// Ouvre la connexion à MongoDB Atlas. async : la connexion passe par le réseau.
async function connectDB(uri) {
  // Message clair si le fichier .env est absent ou incomplet
  if (!uri) {
    throw new Error('MONGODB_URI est manquante dans le fichier .env');
  }

  await mongoose.connect(uri);
  console.log('Connexion à MongoDB Atlas réussie');
}

module.exports = connectDB;
