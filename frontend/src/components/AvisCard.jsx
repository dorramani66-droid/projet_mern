import React from 'react';

// onModifier et onSupprimer sont des fonctions données par la page parente
export default function AvisCard({ avis, estAuteur, onModifier, onSupprimer }) {
  return (
    <div className="card avis">
      <h3>{avis.auteur.name} – {avis.note}/5</h3>
      <p>{avis.commentaire}</p>

      {/* Boutons visibles seulement pour l'auteur ; l'API vérifie aussi */}
      {estAuteur && (
        <div className="actions">
          <button type="button" className="btn" onClick={onModifier}>Modifier</button>
          <button type="button" className="btn btn-danger" onClick={onSupprimer}>Supprimer</button>
        </div>
      )}
    </div>
  );
}
