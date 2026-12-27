import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import AtelierCard from '../components/AtelierCard';
import AtelierForm from '../components/AtelierForm';

export default function GestionAteliers() {
  const { id } = useParams(); // identifiant de l'événement
  const dispatch = useDispatch();

  const [evenement, setEvenement] = useState(null);
  const [ateliers, setAteliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [erreurAction, setErreurAction] = useState('');
  const [idModifie, setIdModifie] = useState(null); // _id de l'atelier en cours de modification

  useEffect(() => {
    async function fetchAteliers() {
      try {
        const resEvenement = await api.get(`/evenements/${id}`);
        const resAteliers = await api.get(`/ateliers?evenement=${id}`);
        setEvenement(resEvenement.data);
        setAteliers(resAteliers.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de contacter le serveur');
      } finally {
        setLoading(false);
      }
    }
    fetchAteliers();
  }, [id]);

  // Pas de try/catch dans les deux fonctions suivantes : AtelierForm attrape et affiche l'erreur
  const handleCreer = async (donnees) => {
    const res = await api.post('/ateliers', { ...donnees, evenement: id });
    setAteliers([...ateliers, res.data]);
    dispatch(showToast('Atelier ajouté'));
  };

  const handleModifier = async (donnees) => {
    const res = await api.put(`/ateliers/${idModifie}`, donnees);
    setAteliers(ateliers.map((a) => (a._id === res.data._id ? res.data : a)));
    setIdModifie(null);
    dispatch(showToast('Atelier modifié'));
  };

  const handleSupprimer = async (atelierId) => {
    try {
      setErreurAction('');
      await api.delete(`/ateliers/${atelierId}`);
      setAteliers(ateliers.filter((a) => a._id !== atelierId));
      dispatch(showToast('Atelier supprimé'));
    } catch (err) {
      setErreurAction(err.response?.data?.message || 'Impossible de contacter le serveur');
    }
  };

  if (loading) return <p>Chargement des ateliers...</p>;
  if (error) return <p className="message-erreur">{error}</p>;

  return (
    <div>
      <Link to={`/evenements/${id}`}>Retour à l'événement</Link>
      <h1>Ateliers : {evenement.titre}</h1>
      {erreurAction && <p className="message-erreur">{erreurAction}</p>}
      {ateliers.length === 0 && <p>Aucun atelier prévu.</p>}

      <div className="card-grid">
        {/* L'atelier en cours de modification est remplacé par un formulaire */}
        {ateliers.map((atelier) =>
          atelier._id === idModifie ? (
            <AtelierForm
              key={atelier._id}
              atelier={atelier}
              onEnregistrer={handleModifier}
              onAnnuler={() => setIdModifie(null)}
            />
          ) : (
            <AtelierCard
              key={atelier._id}
              atelier={atelier}
              onModifier={() => setIdModifie(atelier._id)}
              onSupprimer={() => handleSupprimer(atelier._id)}
            />
          )
        )}
      </div>

      {/* Un seul formulaire à la fois */}
      {!idModifie && (
        <section className="section">
          <AtelierForm onEnregistrer={handleCreer} />
        </section>
      )}
    </div>
  );
}
