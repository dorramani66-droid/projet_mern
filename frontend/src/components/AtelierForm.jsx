import React, { useState } from 'react';

// Sert à créer et à modifier un atelier, comme AvisForm
export default function AtelierForm({ atelier, onEnregistrer, onAnnuler }) {
  const [titre, setTitre] = useState(atelier ? atelier.titre : '');
  const [description, setDescription] = useState(atelier ? atelier.description : '');
  const [duree, setDuree] = useState(atelier ? atelier.duree : '');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  // Un id doit être unique dans la page : on ajoute l'_id de l'atelier,
  // pour que chaque label vise le champ de son propre formulaire
  const suffixe = atelier ? atelier._id : 'nouveau';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim() || !description.trim()) {
      setErreur('Le titre et la description sont obligatoires');
      return;
    }

    try {
      setErreur('');
      setLoading(true);
      await onEnregistrer({ titre, description, duree: Number(duree) });
      // Après une création, on vide les champs pour ajouter un autre atelier
      setTitre('');
      setDescription('');
      setDuree('');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{atelier ? "Modifier l'atelier" : 'Ajouter un atelier'}</h3>
      {erreur && <p className="message-erreur">{erreur}</p>}

      <label htmlFor={`titre-${suffixe}`}>Titre</label>
      <input
        id={`titre-${suffixe}`}
        type="text"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        required
      />

      <label htmlFor={`description-${suffixe}`}>Description</label>
      <textarea
        id={`description-${suffixe}`}
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <label htmlFor={`duree-${suffixe}`}>Durée en minutes</label>
      <input
        id={`duree-${suffixe}`}
        type="number"
        min="1"
        value={duree}
        onChange={(e) => setDuree(e.target.value)}
        required
      />

      <div className="actions">
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Envoi...' : 'Enregistrer'}
        </button>
        {onAnnuler && (
          <button type="button" className="btn btn-secondaire" onClick={onAnnuler}>Annuler</button>
        )}
      </div>
    </form>
  );
}
