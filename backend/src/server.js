const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const carteRoutes = require('./routes/carteRoutes');
const evenementRoutes = require('./routes/evenementRoutes');
const atelierRoutes = require('./routes/atelierRoutes');
const avisRoutes = require('./routes/avisRoutes');

// Charge le fichier .env dans process.env, avant toute lecture de variable
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Autorise seulement notre front : en local, puis en ligne (Vercel)
app.use(cors({ origin: ['http://localhost:5173', process.env.CLIENT_URL] }));

// Lit le corps JSON des requêtes et le range dans req.body
app.use(express.json());

// Sans corps envoyé, req.body vaut undefined : on met un objet vide
// pour que les contrôleurs répondent 400 au lieu de planter en 500
app.use((req, res, next) => {
  if (!req.body) {
    req.body = {};
  }
  next();
});

// Route d'accueil : permet de vérifier que l'API répond
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API du Club Étudiant opérationnelle' });
});

// Montage des routeurs
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/cartes', carteRoutes);
app.use('/api/evenements', evenementRoutes);
app.use('/api/ateliers', atelierRoutes);
app.use('/api/avis', avisRoutes);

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
