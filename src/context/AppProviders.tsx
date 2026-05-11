import { QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@components/common/ErrorBoundary';
import { queryClient } from '@services/api/queryClient';
import type { WithChildren } from '@/types';

export const AppProviders = ({ children }: WithChildren) => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ErrorBoundary>
  );
};
