import React, { useState, useEffect } from 'react';
import api from '../services/api';

// La carte de membre et le changement de mot de passe viendront à la phase 7
export default function Profil() {
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // [] : on charge le profil une seule fois, à l'ouverture de la page
  useEffect(() => {
    async function fetchProfil() {
      try {
        const res = await api.get('/users/profile'); // le jeton est ajouté par api.js
        setProfil(res.data);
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
    <div className="card">
      <h1>Mon profil</h1>
      <p>Nom : {profil.name}</p>
      <p>Email : {profil.email}</p>
      <p>Rôle : {profil.role === 'admin' ? 'Administrateur' : 'Membre'}</p>
    </div>
  );
}
