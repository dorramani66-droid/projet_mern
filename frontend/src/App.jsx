import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Accueil from './pages/Accueil';
import EvenementList from './pages/EvenementList';
import Login from './pages/Login';
import Register from './pages/Register';
import Profil from './pages/Profil';
import Membres from './pages/Membres';
import NotFound from './pages/NotFound';

export default function App() {
  const { theme } = useTheme();

  // La classe light ou dark change les couleurs de toute l'application (voir index.css)
  return (
    <div className={`app-wrapper ${theme}`}>
      <Routes>
        {/* Route parente : Navbar et Footer sont écrits une seule fois */}
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Accueil />} />
          <Route path="evenements" element={<EvenementList />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Pages pour un membre connecté */}
          <Route path="profil" element={<ProtectedRoute><Profil /></ProtectedRoute>} />

          {/* Pages réservées aux admins */}
          <Route path="membres" element={<ProtectedRoute adminOnly><Membres /></ProtectedRoute>} />

          {/* * = toutes les adresses non prévues au-dessus */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}
