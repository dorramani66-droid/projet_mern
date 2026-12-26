import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // empêche le navigateur de recharger la page
    try {
      setErreur('');
      setLoading(true);
      const res = await api.post('/auth/login', { email, password });
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate('/evenements');
    } catch (err) {
      // Pas de réponse du tout = serveur éteint ou injoignable
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-card">
      <h1>Connexion</h1>
      {erreur && <p className="message-erreur">{erreur}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>

      <p>Pas encore de compte ? <Link to="/register">Inscrivez-vous</Link></p>
    </div>
  );
}
