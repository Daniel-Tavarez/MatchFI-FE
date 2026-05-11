import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProviders } from '@context/AppProviders';
import { AppRouter } from '@router/AppRouter';
import '@styles/main.scss';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>,
);
