import React from 'react';

// onModifier et onSupprimer sont donnés seulement par la page admin :
// sur la page de détail, ils sont absents et les boutons ne s'affichent pas
export default function AtelierCard({ atelier, onModifier, onSupprimer }) {
  return (
    <div className="card">
      <h3>{atelier.titre}</h3>
      <p>{atelier.description}</p>
      <p>Durée : {atelier.duree} minutes</p>

      {onModifier && onSupprimer && (
        <div className="actions">
          <button type="button" className="btn" onClick={onModifier}>Modifier</button>
          <button type="button" className="btn btn-danger" onClick={onSupprimer}>Supprimer</button>
        </div>
      )}
    </div>
  );
}
