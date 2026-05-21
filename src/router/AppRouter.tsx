import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '@layouts/MainLayout';
import { FormLayout } from '@layouts/FormLayout';
import { ROUTES } from '@constants/routes';

const Landing = lazy(() =>
  import('@pages/Landing').then((m) => ({ default: m.Landing })),
);
const Login = lazy(() =>
  import('@pages/Login').then((m) => ({ default: m.Login })),
);
const FormStep1 = lazy(() =>
  import('@pages/FormStep1').then((m) => ({ default: m.FormStep1 })),
);
const FormStep2 = lazy(() =>
  import('@pages/FormStep2').then((m) => ({ default: m.FormStep2 })),
);
const FormStep3 = lazy(() =>
  import('@pages/FormStep3').then((m) => ({ default: m.FormStep3 })),
);
const FormStep4 = lazy(() =>
  import('@pages/FormStep4').then((m) => ({ default: m.FormStep4 })),
);
const FormStep5 = lazy(() =>
  import('@pages/FormStep5').then((m) => ({ default: m.FormStep5 })),
);
const Confirmation = lazy(() =>
  import('@pages/Confirmation').then((m) => ({ default: m.Confirmation })),
);
const NotFound = lazy(() =>
  import('@pages/NotFound').then((m) => ({ default: m.NotFound })),
);

const Loading = () => (
  <div style={{ padding: '4rem', textAlign: 'center', color: '#757693' }}>
    Cargando…
  </div>
);

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(Landing) },
      { path: ROUTES.LOGIN, element: withSuspense(Login) },
      { path: ROUTES.NOT_FOUND, element: withSuspense(NotFound) },
    ],
  },
  {
    path: '/',
    element: <FormLayout />,
    children: [
      { path: ROUTES.FORM_STEP_1, element: withSuspense(FormStep1) },
      { path: ROUTES.FORM_STEP_2, element: withSuspense(FormStep2) },
      { path: ROUTES.FORM_STEP_3, element: withSuspense(FormStep3) },
      { path: ROUTES.FORM_STEP_4, element: withSuspense(FormStep4) },
      { path: ROUTES.FORM_STEP_5, element: withSuspense(FormStep5) },
      { path: ROUTES.CONFIRMATION, element: withSuspense(Confirmation) },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
