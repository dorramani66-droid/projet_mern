import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import AtelierCard from '../components/AtelierCard';
import AvisCard from '../components/AvisCard';
import AvisForm from '../components/AvisForm';

export default function EvenementDetail() {
  const { id } = useParams(); // le :id de l'adresse /evenements/:id
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [evenement, setEvenement] = useState(null);
  const [ateliers, setAteliers] = useState([]);
  const [avis, setAvis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [erreurAction, setErreurAction] = useState(''); // erreur après un clic
  const [envoi, setEnvoi] = useState(false); // vrai pendant l'inscription
  const [enModification, setEnModification] = useState(false); // avis en cours de modification
  const [confirmation, setConfirmation] = useState(false); // demande de confirmation avant suppression

  // [id] : on recharge si l'adresse passe à un autre événement
  useEffect(() => {
    async function fetchDetail() {
      try {
        setLoading(true);
        setError(null);
        const resEvenement = await api.get(`/evenements/${id}`);
        const resAteliers = await api.get(`/ateliers?evenement=${id}`);
        const resAvis = await api.get(`/avis?evenement=${id}`);
        setEvenement(resEvenement.data);
        setAteliers(resAteliers.data);
        setAvis(resAvis.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de contacter le serveur');
      } finally {
        setLoading(false);
      }
    }
    fetchDetail();
  }, [id]);

  const handleInscription = async () => {
    try {
      setErreurAction('');
      setEnvoi(true); // bloque le bouton : pas de double clic
      await api.post(`/evenements/${id}/inscription`);
      // On crée un nouvel objet et un nouveau tableau : on ne modifie jamais le state directement
      setEvenement({
        ...evenement,
        participants: [...evenement.participants, { _id: user._id, name: user.name }]
      });
      dispatch(showToast('Inscription réussie'));
    } catch (err) {
      setErreurAction(err.response?.data?.message || 'Impossible de contacter le serveur');
    } finally {
      setEnvoi(false);
    }
  };

  const handleDesinscription = async () => {
    try {
      setErreurAction('');
      setEnvoi(true);
      await api.delete(`/evenements/${id}/inscription`);
      setEvenement({
        ...evenement,
        participants: evenement.participants.filter((p) => p._id !== user._id)
      });
      dispatch(showToast('Désinscription réussie'));
    } catch (err) {
      setErreurAction(err.response?.data?.message || 'Impossible de contacter le serveur');
    } finally {
      setEnvoi(false);
    }
  };

  // Pas de try/catch dans les deux fonctions suivantes : AvisForm attrape et affiche l'erreur
  const handleCreerAvis = async ({ note, commentaire }) => {
    const res = await api.post('/avis', { note, commentaire, evenement: id });
    setAvis([...avis, res.data]);
    dispatch(showToast('Avis ajouté'));
  };

  const handleModifierAvis = async ({ note, commentaire }) => {
    const res = await api.put(`/avis/${monAvis._id}`, { note, commentaire });
    // map remplace seulement l'avis modifié
    setAvis(avis.map((a) => (a._id === res.data._id ? res.data : a)));
    setEnModification(false);
    dispatch(showToast('Avis modifié'));
  };

  const handleSupprimerAvis = async (avisId) => {
    try {
      setErreurAction('');
      await api.delete(`/avis/${avisId}`);
      setAvis(avis.filter((a) => a._id !== avisId));
      dispatch(showToast('Avis supprimé'));
    } catch (err) {
      setErreurAction(err.response?.data?.message || 'Impossible de contacter le serveur');
    }
  };

  const handleSupprimerEvenement = async () => {
    try {
      setErreurAction('');
      setEnvoi(true);
      await api.delete(`/evenements/${id}`);
      dispatch(showToast('Événement supprimé'));
      navigate('/evenements'); // cette page n'existe plus
    } catch (err) {
      setErreurAction(err.response?.data?.message || 'Impossible de contacter le serveur');
      setEnvoi(false);
    }
  };

  if (loading) return <p>Chargement de l'événement...</p>;
  if (error) return <p className="message-erreur">{error}</p>;

  // Valeurs calculées à chaque affichage : inutile de les garder dans un state.
  // Ici les _id sont du texte (JSON), donc === suffit, sans toString.
  const places = evenement.capacite - evenement.participants.length;
  const estInscrit = user && evenement.participants.some((p) => p._id === user._id);
  const monAvis = user && avis.find((a) => a.auteur?._id === user._id);
  const estAdmin = user?.role === 'admin';

  return (
    <div>
      <Link to="/evenements">Retour à la liste</Link>

      <section className="section">
        <h1>{evenement.titre}</h1>
        <p>{evenement.description}</p>
        <p>Date : {new Date(evenement.date).toLocaleDateString('fr-FR')}</p>
        <p>Lieu : {evenement.lieu}</p>
        <p>{places > 0 ? `Places restantes : ${places}` : 'Complet'}</p>
      </section>

      {estAdmin && !confirmation && (
        <div className="actions section">
          <Link to={`/evenements/${id}/modifier`} className="btn">Modifier l'événement</Link>
          <Link to={`/evenements/${id}/ateliers`} className="btn">Gérer les ateliers</Link>
          <button type="button" className="btn btn-danger" onClick={() => setConfirmation(true)}>
            Supprimer l'événement
          </button>
        </div>
      )}

      {/* La suppression est définitive : on demande un deuxième clic */}
      {estAdmin && confirmation && (
        <div className="card section">
          <p>Supprimer cet événement, ses ateliers et ses avis ?</p>
          <div className="actions">
            <button type="button" className="btn btn-danger" onClick={handleSupprimerEvenement} disabled={envoi}>
              Oui, supprimer
            </button>
            <button type="button" className="btn btn-secondaire" onClick={() => setConfirmation(false)}>
              Non, annuler
            </button>
          </div>
        </div>
      )}

      {erreurAction && <p className="message-erreur">{erreurAction}</p>}

      {/* Trois cas : visiteur, membre inscrit, membre non inscrit */}
      {!user && <p><Link to="/login">Connectez-vous</Link> pour vous inscrire.</p>}
      {user && estInscrit && (
        <button type="button" className="btn btn-secondaire" onClick={handleDesinscription} disabled={envoi}>
          Se désinscrire
        </button>
      )}
      {user && !estInscrit && (
        <button type="button" className="btn" onClick={handleInscription} disabled={envoi || places <= 0}>
          S'inscrire
        </button>
      )}

      <section className="section">
        <h2>Ateliers ({ateliers.length})</h2>
        {ateliers.length === 0 && <p>Aucun atelier prévu.</p>}
        <div className="card-grid">
          {ateliers.map((atelier) => (
            <AtelierCard key={atelier._id} atelier={atelier} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Participants ({evenement.participants.length})</h2>
        {evenement.participants.length === 0 && <p>Aucun participant pour le moment.</p>}
        <ul className="liste">
          {evenement.participants.map((participant) => (
            <li key={participant._id}>{participant.name}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Avis ({avis.length})</h2>
        {avis.length === 0 && <p>Aucun avis pour le moment.</p>}

        {avis.map((a) =>
          enModification && monAvis && a._id === monAvis._id ? (
            <AvisForm
              key={a._id}
              avis={a}
              onEnregistrer={handleModifierAvis}
              onAnnuler={() => setEnModification(false)}
            />
          ) : (
            <AvisCard
              key={a._id}
              avis={a}
              estAuteur={user && a.auteur?._id === user._id}
              estAdmin={estAdmin}
              onModifier={() => setEnModification(true)}
              onSupprimer={() => handleSupprimerAvis(a._id)}
            />
          )
        )}

        {/* Un seul avis par membre, et seulement s'il est inscrit */}
        {estInscrit && !monAvis && <AvisForm onEnregistrer={handleCreerAvis} />}
      </section>
    </div>
  );
}
