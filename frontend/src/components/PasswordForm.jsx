import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';

export default function PasswordForm() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.trim().length < 6) {
      setErreur('Le nouveau mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      setErreur('');
      setLoading(true);
      await api.put('/users/update-password', { oldPassword, newPassword });
      dispatch(showToast('Mot de passe modifié'));
      setOldPassword('');
      setNewPassword('');
    } catch (err) {
      // Ancien mot de passe faux : 401, mais api.js ne ferme pas la session ici
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Changer mon mot de passe</h2>
      {erreur && <p className="message-erreur">{erreur}</p>}

      <label htmlFor="oldPassword">Ancien mot de passe</label>
      <input
        id="oldPassword"
        type="password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
        required
      />

      <label htmlFor="newPassword">Nouveau mot de passe (6 caractères minimum)</label>
      <input
        id="newPassword"
        type="password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        required
      />

      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Envoi...' : 'Modifier'}
      </button>
    </form>
  );
}
