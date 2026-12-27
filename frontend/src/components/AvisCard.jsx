import React from 'react';

// onModifier et onSupprimer sont des fonctions données par la page parente
export default function AvisCard({ avis, estAuteur, estAdmin, onModifier, onSupprimer }) {
  return (
    <div className="card avis">
      {/* auteur vaut null si son compte a été effacé à la main dans Atlas */}
      <h3>{avis.auteur ? avis.auteur.name : 'Compte supprimé'} – {avis.note}/5</h3>
      <p>{avis.commentaire}</p>

      {/* Modifier : l'auteur seulement. Supprimer : l'auteur ou un admin. L'API vérifie aussi. */}
      <div className="actions">
        {estAuteur && (
          <button type="button" className="btn" onClick={onModifier}>Modifier</button>
        )}
        {(estAuteur || estAdmin) && (
          <button type="button" className="btn btn-danger" onClick={onSupprimer}>Supprimer</button>
        )}
      </div>
    </div>
  );
}
