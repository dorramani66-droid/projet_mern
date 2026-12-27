import React from 'react';
import { Link } from 'react-router-dom';

export default function EvenementCard({ evenement }) {
  const places = evenement.capacite - evenement.participants.length;

  return (
    <div className="card">
      <h3>{evenement.titre}</h3>
      <p>Date : {new Date(evenement.date).toLocaleDateString('fr-FR')}</p>
      <p>Lieu : {evenement.lieu}</p>
      <p>{places > 0 ? `Places restantes : ${places}` : 'Complet'}</p>
      <Link to={`/evenements/${evenement._id}`}>Voir le détail</Link>
    </div>
  );
}
