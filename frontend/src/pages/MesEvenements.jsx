import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import EvenementCard from '../components/EvenementCard';

export default function MesEvenements() {
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMesEvenements() {
      try {
        // L'API reconnaît le membre grâce au jeton : pas besoin d'envoyer son _id
        const res = await api.get('/evenements/mes-evenements');
        setEvenements(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de contacter le serveur');
      } finally {
        setLoading(false);
      }
    }
    fetchMesEvenements();
  }, []);

  if (loading) return <p>Chargement de vos événements...</p>;
  if (error) return <p className="message-erreur">{error}</p>;

  return (
    <div>
      <h1>Mes événements</h1>

      {evenements.length === 0 && (
        <p>
          Vous n'êtes inscrit à aucun événement.{' '}
          <Link to="/evenements">Voir les événements</Link>
        </p>
      )}

      <div className="card-grid">
        {evenements.map((evenement) => (
          <EvenementCard key={evenement._id} evenement={evenement} />
        ))}
      </div>
    </div>
  );
}
