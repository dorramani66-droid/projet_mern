import React from 'react';

// Composant réutilisable : le texte affiché vient des props
export default function InfoCard({ titre, texte }) {
  return (
    <div className="card">
      <h3>{titre}</h3>
      <p>{texte}</p>
    </div>
  );
}
