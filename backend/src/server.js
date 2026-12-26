const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

// Charge le fichier .env dans process.env, avant toute lecture de variable
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Lit le corps JSON des requêtes et le range dans req.body
app.use(express.json());

// Route d'accueil : permet de vérifier que l'API répond
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API du Club Étudiant opérationnelle' });
});

// Montage des routeurs
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// On se connecte d'abord à la base : sans elle, l'API ne sert à rien
(async () => {
  try {
    // Sans cette clé, impossible de signer les jetons
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET est manquante dans le fichier .env');
    }

    await connectDB(process.env.MONGODB_URI);

    app.listen(PORT, () => {
      console.log(`Serveur en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur au démarrage du serveur :', err.message);
    process.exit(1); // 1 = arrêt à cause d'une erreur
  }
})();
