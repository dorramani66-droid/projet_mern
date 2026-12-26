import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

// NavLink nous donne isActive : vrai si le lien correspond à la page affichée
const classeLien = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <div className="container navbar-contenu">
        <Link to="/" className="logo">Club Étudiant</Link>

        <nav className="nav-liens">
          {/* end : sans lui, Accueil resterait actif sur toutes les pages */}
          <NavLink to="/" end className={classeLien}>Accueil</NavLink>
          <NavLink to="/evenements" className={classeLien}>Événements</NavLink>
          <button type="button" className="btn-theme" onClick={toggleTheme}>
            {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
          </button>
        </nav>
      </div>
    </header>
  );
}
