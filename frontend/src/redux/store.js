import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import uiReducer from './uiSlice';

// Le store rassemble tous les slices : state.auth (session) et state.ui (toast)
export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer
  }
});
