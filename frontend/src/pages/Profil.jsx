import React, { useState, useEffect } from 'react';
import api from '../services/api';
import CarteForm from '../components/CarteForm';
import PasswordForm from '../components/PasswordForm';

export default function Profil() {
  const [profil, setProfil] = useState(null);
  const [carte, setCarte] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // [] : on charge le profil et la carte une seule fois, à l'ouverture de la page
  useEffect(() => {
    async function fetchProfil() {
      try {
        const resProfil = await api.get('/users/profile'); // le jeton est ajouté par api.js
        const resCarte = await api.get('/cartes/me');
        setProfil(resProfil.data);
        setCarte(resCarte.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de contacter le serveur');
      } finally {
        setLoading(false);
      }
    }
    fetchProfil();
  }, []);

  if (loading) return <p>Chargement du profil...</p>;
  if (error) return <p className="message-erreur">{error}</p>;

  return (
    <div>
      <h1>Mon profil</h1>
      <div className="card-grid">
        <div className="card">
          <h2>Mes informations</h2>
          <p>Nom : {profil.name}</p>
          <p>Email : {profil.email}</p>
          <p>Rôle : {profil.role === 'admin' ? 'Administrateur' : 'Membre'}</p>
        </div>
        <CarteForm carte={carte} />
        <PasswordForm />
      </div>
    </div>
  );
}
