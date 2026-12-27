import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

// Petit message vert, affiché 3 secondes après une action réussie
export default function NotificationToast() {
  const { message, visible } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!visible) return;

    const timerId = setTimeout(() => {
      dispatch(hideToast());
    }, 3000);

    // Nettoyage : si un autre message arrive, on annule l'ancien minuteur.
    // Sinon, il fermerait le nouveau message trop tôt.
    return () => clearTimeout(timerId);
  }, [visible, message, dispatch]);

  if (!visible) return null;

  return <div className="toast" role="status">{message}</div>;
}
