import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import EvenementForm from '../components/EvenementForm';

export default function EvenementCreate() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Pas de try/catch : EvenementForm attrape et affiche l'erreur
  const handleCreer = async (donnees) => {
    const res = await api.post('/evenements', donnees);
    dispatch(showToast('Événement créé'));
    navigate(`/evenements/${res.data._id}`);
  };

  return (
    <div>
      <h1>Nouvel événement</h1>
      <EvenementForm onEnregistrer={handleCreer} />
    </div>
  );
}
