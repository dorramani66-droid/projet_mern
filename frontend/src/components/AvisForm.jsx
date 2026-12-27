import React, { useState } from 'react';

// Sert à créer et à modifier un avis.
// En modification, avis contient les anciennes valeurs ; en création, il est absent.
export default function AvisForm({ avis, onEnregistrer, onAnnuler }) {
  const [note, setNote] = useState(avis ? avis.note : 5);
  const [commentaire, setCommentaire] = useState(avis ? avis.commentaire : '');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!commentaire.trim()) {
      setErreur('Le commentaire est obligatoire');
      return;
    }

    try {
      setErreur('');
      setLoading(true);
      // La page parente appelle l'API, puis retire ce formulaire de l'écran
      await onEnregistrer({ note, commentaire });
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur');
      setLoading(false);
    }
  };

  return (
    <form className="card avis" onSubmit={handleSubmit}>
      <h3>{avis ? 'Modifier mon avis' : 'Donner mon avis'}</h3>
      {erreur && <p className="message-erreur">{erreur}</p>}

      <label htmlFor="note">Note</label>
      {/* Un select renvoie du texte : Number le transforme en nombre */}
      <select id="note" value={note} onChange={(e) => setNote(Number(e.target.value))}>
        {[1, 2, 3, 4, 5].map((valeur) => (
          <option key={valeur} value={valeur}>{valeur}/5</option>
        ))}
      </select>

      <label htmlFor="commentaire">Commentaire</label>
      <textarea
        id="commentaire"
        rows="3"
        value={commentaire}
        onChange={(e) => setCommentaire(e.target.value)}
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
