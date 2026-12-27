import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '../context/ThemeContext';
import { logout } from '../redux/authSlice';

// NavLink nous donne isActive : vrai si le lien correspond à la page affichée
const classeLien = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-contenu">
        <Link to="/" className="logo">Club Étudiant</Link>

        <nav className="nav-liens">
          {/* end : sans lui, Accueil resterait actif sur toutes les pages */}
          <NavLink to="/" end className={classeLien}>Accueil</NavLink>
          <NavLink to="/evenements" className={classeLien}>Événements</NavLink>

          {/* Lien réservé aux admins */}
          {user && user.role === 'admin' && (
            <NavLink to="/membres" className={classeLien}>Membres</NavLink>
          )}

          {/* Connecté : profil et déconnexion. Visiteur : connexion et inscription */}
          {user ? (
            <>
              <NavLink to="/mes-evenements" className={classeLien}>Mes événements</NavLink>
              <NavLink to="/profil" className={classeLien}>Profil</NavLink>
              <button type="button" className="btn-nav" onClick={handleLogout}>
                Déconnexion ({user.name})
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={classeLien}>Connexion</NavLink>
              <NavLink to="/register" className={classeLien}>Inscription</NavLink>
            </>
          )}

          <button type="button" className="btn-nav" onClick={toggleTheme}>
            {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
          </button>
        </nav>
      </div>
    </header>
  );
}
