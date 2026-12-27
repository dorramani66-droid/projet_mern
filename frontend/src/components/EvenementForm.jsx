import React, { useState } from 'react';

// Sert à créer et à modifier un événement.
// En modification, evenement contient les anciennes valeurs ; en création, il est absent.
export default function EvenementForm({ evenement, onEnregistrer }) {
  const [titre, setTitre] = useState(evenement ? evenement.titre : '');
  const [description, setDescription] = useState(evenement ? evenement.description : '');
  // Un champ date attend "2027-03-10" : on garde les 10 premiers caractères de "2027-03-10T00:00:00.000Z"
  const [date, setDate] = useState(evenement ? evenement.date.slice(0, 10) : '');
  const [lieu, setLieu] = useState(evenement ? evenement.lieu : '');
  const [capacite, setCapacite] = useState(evenement ? evenement.capacite : '');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // required accepte des espaces : on vérifie donc avec trim
    if (!titre.trim() || !description.trim() || !lieu.trim()) {
      setErreur('Le titre, la description et le lieu sont obligatoires');
      return;
    }

    try {
      setErreur('');
      setLoading(true);
      // La page parente appelle l'API, puis change de page
      await onEnregistrer({ titre, description, date, lieu, capacite: Number(capacite) });
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur');
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      {erreur && <p className="message-erreur">{erreur}</p>}

      <label htmlFor="titre">Titre</label>
      <input
        id="titre"
        type="text"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        required
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        rows="4"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <label htmlFor="date">Date</label>
      <input
        id="date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <label htmlFor="lieu">Lieu</label>
      <input
        id="lieu"
        type="text"
        value={lieu}
        onChange={(e) => setLieu(e.target.value)}
        required
      />

      <label htmlFor="capacite">Capacité</label>
      <input
        id="capacite"
        type="number"
        min="1"
        value={capacite}
        onChange={(e) => setCapacite(e.target.value)}
        required
      />

      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Envoi...' : 'Enregistrer'}
      </button>
    </form>
  );
}
