export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'https://localhost:7224/api',
  appName: import.meta.env.VITE_APP_NAME ?? 'MatchFI',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  mode: import.meta.env.MODE,
} as const;
