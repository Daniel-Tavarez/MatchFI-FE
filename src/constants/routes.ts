export const ROUTES = {
  HOME:         '/',
  LOGIN:        '/login',
  FORM_STEP_1:  '/formulario/paso-1',
  FORM_STEP_2:  '/formulario/paso-2',
  FORM_STEP_3:  '/formulario/paso-3',
  CONFIRMATION: '/confirmacion',
  NOT_FOUND:    '*',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
