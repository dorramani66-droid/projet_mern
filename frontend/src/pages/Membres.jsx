import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';

export default function Membres() {
  const admin = useSelector((state) => state.auth.user); // l'admin connecté
  const dispatch = useDispatch();

  const [membres, setMembres] = useState([]);
  const [cartes, setCartes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [erreurAction, setErreurAction] = useState('');

  useEffect(() => {
    async function fetchMembres() {
      try {
        const resMembres = await api.get('/users');
        const resCartes = await api.get('/cartes');
        setMembres(resMembres.data);
        setCartes(resCartes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de contacter le serveur');
      } finally {
        setLoading(false);
      }
    }
    fetchMembres();
  }, []);

  const handleChangerRole = async (membre) => {
    const nouveauRole = membre.role === 'admin' ? 'user' : 'admin';
    try {
      setErreurAction('');
      const res = await api.put(`/users/${membre._id}/role`, { role: nouveauRole });
      setMembres(membres.map((m) => (m._id === res.data._id ? res.data : m)));
      dispatch(showToast(`Rôle de ${membre.name} modifié`));
    } catch (err) {
      setErreurAction(err.response?.data?.message || 'Impossible de contacter le serveur');
    }
  };

  // Retrouve la carte d'un membre (relation 1:1) : user est rempli par populate
  const trouverCarte = (membreId) => cartes.find((c) => c.user?._id === membreId);

  if (loading) return <p>Chargement des membres...</p>;
  if (error) return <p className="message-erreur">{error}</p>;

  return (
    <div>
      <h1>Membres ({membres.length})</h1>
      {erreurAction && <p className="message-erreur">{erreurAction}</p>}

      <div className="card tableau">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Carte</th>
              <th>Téléphone</th>
              <th>Rôle</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {membres.map((membre) => (
              <tr key={membre._id}>
                <td>{membre.name}</td>
                <td>{membre.email}</td>
                <td>{trouverCarte(membre._id)?.numero || '-'}</td>
                <td>{trouverCarte(membre._id)?.telephone || '-'}</td>
                <td>{membre.role === 'admin' ? 'Administrateur' : 'Membre'}</td>
                <td>
                  {/* Un admin ne change pas son propre rôle ; l'API le refuse aussi */}
                  {membre._id === admin._id ? (
                    'Vous'
                  ) : (
                    <button type="button" className="btn" onClick={() => handleChangerRole(membre)}>
                      {membre.role === 'admin' ? 'Rendre membre' : 'Rendre admin'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
