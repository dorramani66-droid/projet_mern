import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import EvenementList from './pages/EvenementList';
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
          {/* * = toutes les adresses non prévues au-dessus */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}
