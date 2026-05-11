# MatchFI Frontend

Stack moderno para frontend escalable: **Vite + React 19 + TypeScript + SCSS Modules**, con React Router 7, TanStack Query 5 y Zustand 5.

## Stack

- **Vite 8** — dev server / build
- **React 19** + **TypeScript 6** (strict mode)
- **SCSS** (sass-embedded) con arquitectura 7-1 simplificada y CSS Modules
- **React Router 7** (`createBrowserRouter` con lazy loading)
- **TanStack Query 5** (server state)
- **Zustand 5** (client state, con persistencia)
- **Axios** (HTTP client con interceptores)
- **ESLint** + **Prettier** + **EditorConfig**

## Scripts

```bash
npm run dev          # Dev server (http://localhost:5173)
npm run build        # Build producción (tsc + vite build)
npm run preview      # Preview del build
npm run lint         # ESLint
npm run lint:fix     # ESLint --fix
npm run format       # Prettier
npm run format:check # Prettier check
npm run type-check   # tsc --noEmit
```

## Estructura

```
src/
├── assets/          # imágenes, iconos, fonts
├── components/
│   ├── ui/          # componentes UI puros (Button, Input...)
│   └── common/      # componentes compartidos (ErrorBoundary...)
├── config/          # variables de entorno tipadas
├── constants/       # rutas, storage keys, etc.
├── context/         # providers globales (AppProviders)
├── features/        # módulos de dominio (vertical slices)
├── hooks/           # hooks reutilizables
├── layouts/         # layouts (MainLayout)
├── pages/           # vistas por ruta (Home, NotFound)
├── router/          # AppRouter
├── services/
│   └── api/         # axios client + queryClient
├── store/           # stores Zustand
├── styles/          # SCSS globales (abstracts, base, themes)
├── types/           # tipos compartidos + scss.d.ts
├── utils/           # helpers (cn, format)
└── main.tsx
```

## Path aliases

Configurados en `vite.config.ts` y `tsconfig.app.json`:

```ts
import { Button } from '@components/ui';
import { useTheme } from '@hooks/useTheme';
import { apiClient } from '@services/api';
```

## SCSS

- Variables, mixins y funciones en `src/styles/abstracts/`.
- Vite inyecta `@use 'abstracts' as *;` automáticamente en cada archivo SCSS de entrada (vía `additionalData`).
- Los partials cargados por `@use` deben declarar su propio `@use '../abstracts' as *;`.
- Temas con CSS variables (`light` / `dark`) y toggle vía `useTheme()`.

## Variables de entorno

Copia `.env.example` a `.env` y ajusta:

```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=MatchFI
VITE_PORT=5173
```

## Comenzar

```bash
npm install
cp .env.example .env
npm run dev
```
