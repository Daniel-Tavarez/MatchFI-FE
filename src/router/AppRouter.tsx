import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '@layouts/MainLayout';
import { ROUTES } from '@constants/routes';

const Home = lazy(() =>
  import('@pages/Home').then((m) => ({ default: m.Home })),
);
const NotFound = lazy(() =>
  import('@pages/NotFound').then((m) => ({ default: m.NotFound })),
);

const Loading = () => <div style={{ padding: '2rem' }}>Loading…</div>;

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: ROUTES.NOT_FOUND,
        element: (
          <Suspense fallback={<Loading />}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
