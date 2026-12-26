import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Déclarer : une seule fois, hors de tout composant
export const ThemeContext = createContext(null);

// 2. Fournir : partage le thème avec tous les composants placés à l'intérieur
export function ThemeProvider({ children }) {
  // La fonction est appelée une seule fois, au premier affichage
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'light';
  });

  // Enregistre le choix à chaque changement, pour le retrouver après F5
  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consommer : un hook court, qui prévient si on a oublié ThemeProvider
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme doit être utilisé à l'intérieur d'un <ThemeProvider>");
  }
  return context;
}
