import React from 'react';
import { Link } from 'react-router-dom';
import InfoCard from '../components/InfoCard';

// Liste fixe : hors du composant, elle n'est pas recréée à chaque affichage
const infos = [
  { id: 1, titre: 'Événements', texte: 'Consultez les événements du club et réservez votre place.' },
  { id: 2, titre: 'Ateliers', texte: 'Découvrez les ateliers proposés pendant chaque événement.' },
  { id: 3, titre: 'Avis', texte: 'Donnez une note et un commentaire après votre inscription.' }
];

export default function Accueil() {
  return (
    <div>
      <section className="accueil-intro">
        <h1>Bienvenue au Club Étudiant</h1>
        <p>Participez aux événements et aux ateliers organisés par les étudiants.</p>
        <Link to="/evenements" className="btn">Voir les événements</Link>
      </section>

      <div className="card-grid">
        {infos.map((info) => (
          <InfoCard key={info.id} titre={info.titre} texte={info.texte} />
        ))}
      </div>
    </div>
  );
}
