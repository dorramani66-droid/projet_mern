import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Accueil from './pages/Accueil';
import EvenementList from './pages/EvenementList';
import EvenementDetail from './pages/EvenementDetail';
import EvenementCreate from './pages/EvenementCreate';
import EvenementEdit from './pages/EvenementEdit';
import GestionAteliers from './pages/GestionAteliers';
import MesEvenements from './pages/MesEvenements';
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
          <Route path="evenements/:id" element={<EvenementDetail />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Pages pour un membre connecté */}
          <Route path="mes-evenements" element={<ProtectedRoute><MesEvenements /></ProtectedRoute>} />
          <Route path="profil" element={<ProtectedRoute><Profil /></ProtectedRoute>} />

          {/* Pages réservées aux admins */}
          <Route path="evenements/nouveau" element={<ProtectedRoute adminOnly><EvenementCreate /></ProtectedRoute>} />
          <Route path="evenements/:id/modifier" element={<ProtectedRoute adminOnly><EvenementEdit /></ProtectedRoute>} />
          <Route path="evenements/:id/ateliers" element={<ProtectedRoute adminOnly><GestionAteliers /></ProtectedRoute>} />
          <Route path="membres" element={<ProtectedRoute adminOnly><Membres /></ProtectedRoute>} />

          {/* * = toutes les adresses non prévues au-dessus */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}
