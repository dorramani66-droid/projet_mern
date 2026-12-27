import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import EvenementCard from '../components/EvenementCard';

export default function EvenementList() {
  const user = useSelector((state) => state.auth.user);
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    async function fetchEvenements() {
      try {
        const res = await api.get('/evenements');
        setEvenements(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de contacter le serveur');
      } finally {
        setLoading(false);
      }
    }
    fetchEvenements();
  }, []);

  if (loading) return <p>Chargement des événements...</p>;
  if (error) return <p className="message-erreur">{error}</p>;

  // Filtre local : on cherche dans la liste déjà chargée, sans rappeler l'API.
  // toLowerCase des deux côtés : majuscules et minuscules sont traitées pareil.
  const texte = recherche.toLowerCase();
  const evenementsFiltres = evenements.filter(
    (evenement) =>
      evenement.titre.toLowerCase().includes(texte) ||
      evenement.lieu.toLowerCase().includes(texte)
  );

  return (
    <div>
      <h1>Événements</h1>

      {user?.role === 'admin' && (
        <p className="section">
          <Link to="/evenements/nouveau" className="btn">Nouvel événement</Link>
        </p>
      )}

      <label htmlFor="recherche">Rechercher par titre ou par lieu</label>
      <input
        id="recherche"
        type="text"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {evenementsFiltres.length === 0 && <p>Aucun événement trouvé.</p>}

      <div className="card-grid">
        {evenementsFiltres.map((evenement) => (
          <EvenementCard key={evenement._id} evenement={evenement} />
        ))}
      </div>
    </div>
  );
}
