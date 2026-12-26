import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

// Le store rassemble tous les slices : ici, la session est dans state.auth
export const store = configureStore({
  reducer: {
    auth: authReducer
  }
});
