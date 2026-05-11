import type { ReactNode } from 'react';

export interface WithChildren {
  children: ReactNode;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type Nullable<T> = T | null;
export type Maybe<T> = T | undefined;
