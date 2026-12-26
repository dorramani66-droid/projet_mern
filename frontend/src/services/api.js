import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// L'adresse vient de .env : elle change entre le local et la version en ligne
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

// Avant chaque requête : ajoute le jeton si on est connecté.
// Ce fichier n'est pas un composant, donc on lit le store sans useSelector.
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Sur ces deux routes, 401 veut dire « mauvais mot de passe », pas « session finie »
const routesMotDePasse = ['/auth/login', '/users/update-password'];

// Après chaque réponse : si le jeton est expiré ou refusé, on ferme la session
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !routesMotDePasse.includes(error.config.url)) {
      store.dispatch(logout());
      window.location.href = '/login';
    }
    // On renvoie l'erreur : le catch de la page doit la recevoir
    return Promise.reject(error);
  }
);

export default api;
