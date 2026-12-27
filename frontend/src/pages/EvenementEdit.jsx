import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import EvenementForm from '../components/EvenementForm';

export default function EvenementEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [evenement, setEvenement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // On charge l'événement pour préremplir le formulaire
  useEffect(() => {
    async function fetchEvenement() {
      try {
        const res = await api.get(`/evenements/${id}`);
        setEvenement(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de contacter le serveur');
      } finally {
        setLoading(false);
      }
    }
    fetchEvenement();
  }, [id]);

  const handleModifier = async (donnees) => {
    await api.put(`/evenements/${id}`, donnees);
    dispatch(showToast('Événement modifié'));
    navigate(`/evenements/${id}`);
  };

  // Le formulaire s'affiche seulement après le chargement :
  // ses useState lisent les anciennes valeurs une seule fois, au premier affichage
  if (loading) return <p>Chargement de l'événement...</p>;
  if (error) return <p className="message-erreur">{error}</p>;

  return (
    <div>
      <Link to={`/evenements/${id}`}>Retour à l'événement</Link>
      <h1>Modifier l'événement</h1>
      <EvenementForm evenement={evenement} onEnregistrer={handleModifier} />
    </div>
  );
}
