import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-centree">
      <h1>404 – Page introuvable</h1>
      <p>Cette adresse n'existe pas.</p>
      <Link to="/" className="btn">Retour à l'accueil</Link>
    </div>
  );
}
