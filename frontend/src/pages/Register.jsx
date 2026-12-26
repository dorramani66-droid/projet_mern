import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [telephone, setTelephone] = useState('');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Réponse rapide pour l'utilisateur ; l'API refait les mêmes vérifications
    if (password.trim().length < 6) {
      setErreur('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    // Le téléphone est facultatif : on le vérifie seulement s'il est rempli
    if (telephone && !/^\d{8}$/.test(telephone)) {
      setErreur('Le téléphone doit contenir 8 chiffres');
      return;
    }

    try {
      setErreur('');
      setLoading(true);
      const res = await api.post('/auth/register', { name, email, password, telephone });
      // L'API renvoie déjà un jeton : le nouveau membre est connecté tout de suite
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate('/evenements');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-card">
      <h1>Inscription</h1>
      {erreur && <p className="message-erreur">{erreur}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Nom</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Mot de passe (6 caractères minimum)</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label htmlFor="telephone">Téléphone (facultatif, 8 chiffres)</label>
        <input
          id="telephone"
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
        />

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Inscription...' : "S'inscrire"}
        </button>
      </form>

      <p>Déjà un compte ? <Link to="/login">Connectez-vous</Link></p>
    </div>
  );
}
