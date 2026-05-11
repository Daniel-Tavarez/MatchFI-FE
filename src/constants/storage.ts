export const STORAGE_KEYS = {
  AUTH_TOKEN: 'matchfi.auth.token',
  THEME: 'matchfi.theme',
  USER: 'matchfi.user',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
