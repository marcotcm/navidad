import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

/**
 * Custom hook to access global AppContext state.
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp debe usarse dentro de un AppProvider');
  }
  return context;
}
