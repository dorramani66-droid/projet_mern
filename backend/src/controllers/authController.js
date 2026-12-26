const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const CarteMembre = require('../models/carteMembreModel');

const estNonVide = (texte) => typeof texte === 'string' && texte.trim().length > 0;

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// Réponse commune à register et login : le mot de passe n'y figure jamais
const creerReponse = (user) => ({
  token: generateToken(user._id, user.role),
  user: { _id: user._id, name: user.name, email: user.email, role: user.role }
});

// POST /api/auth/register
const registerUser = async (req, res) => {
  try {
    // On ne lit pas role : un visiteur ne peut pas se déclarer admin
    const { name, email, password, telephone } = req.body;

    if (!estNonVide(name) || !estNonVide(email) || !estNonVide(password)) {
      return res.status(400).json({ message: 'Nom, email et mot de passe requis' });
    }
    // Vérifié ici, car le modèle ne reçoit que le hash
    if (password.trim().length < 6) {
      return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword, role: 'user' });

    try {
      await CarteMembre.create({ numero: 'CM-' + Date.now(), telephone, user: user._id });
    } catch (err) {
      // Pas de membre sans carte : on annule l'inscription
      await User.findByIdAndDelete(user._id);
      throw err; // traitée par le catch principal
    }

    res.status(201).json(creerReponse(user));
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    // 11000 : doublon refusé par un index unique de MongoDB
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Email ou numéro de carte déjà utilisé, réessayez' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!estNonVide(email) || !estNonVide(password)) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // Même message : on ne révèle pas si l'email existe
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

    res.status(200).json(creerReponse(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { registerUser, loginUser };
