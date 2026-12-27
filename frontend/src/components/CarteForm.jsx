import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';

// Affiche la carte du membre et permet de modifier son téléphone
export default function CarteForm({ carte }) {
  // Une carte sans téléphone n'a pas ce champ : on met un texte vide
  const [telephone, setTelephone] = useState(carte.telephone || '');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (telephone && !/^\d{8}$/.test(telephone)) {
      setErreur('Le téléphone doit contenir 8 chiffres');
      return;
    }

    try {
      setErreur('');
      setLoading(true);
      await api.put('/cartes/me', { telephone });
      dispatch(showToast('Téléphone enregistré'));
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Ma carte de membre</h2>
      <p>Numéro : {carte.numero}</p>
      <p>Adhésion : {new Date(carte.dateAdhesion).toLocaleDateString('fr-FR')}</p>
      {erreur && <p className="message-erreur">{erreur}</p>}

      <label htmlFor="telephone">Téléphone (8 chiffres)</label>
      <input
        id="telephone"
        type="tel"
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
      />
      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Envoi...' : 'Enregistrer'}
      </button>
    </form>
  );
}
