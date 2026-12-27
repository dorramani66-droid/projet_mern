import React from 'react';

export default function AtelierCard({ atelier }) {
  return (
    <div className="card">
      <h3>{atelier.titre}</h3>
      <p>{atelier.description}</p>
      <p>Durée : {atelier.duree} minutes</p>
    </div>
  );
}
