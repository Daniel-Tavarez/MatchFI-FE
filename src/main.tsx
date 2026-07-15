import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProviders } from '@context/AppProviders';
import { AppRouter } from '@router/AppRouter';
import '@styles/main.scss';

// Mocks desactivados: la app consume el backend real (MatchFi.API).
// Para simular respuestas sin backend, define VITE_USE_MOCKS=true en tu .env.
import { activateMocks } from '@services/api/mock';
if (import.meta.env.VITE_USE_MOCKS === 'true') activateMocks();

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>,
);
