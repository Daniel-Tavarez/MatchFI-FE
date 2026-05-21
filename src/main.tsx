import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProviders } from '@context/AppProviders';
import { AppRouter } from '@router/AppRouter';
import '@styles/main.scss';

// Activa mocks hasta que el BE esté disponible.
// Para desactivar: eliminar estas dos líneas.
import { activateMocks } from '@services/api/mock';
activateMocks();

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>,
);
