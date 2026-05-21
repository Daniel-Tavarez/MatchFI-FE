import { apiClient } from './client';
import type { CreateUser, GetUser, LoginRequest, LoginResponse, UpdateUser } from '@/types/api';

export const userService = {
  register: (data: CreateUser) =>
    apiClient.post<CreateUser>('/user/register', data).then((r) => r.data),

  login: (data: LoginRequest) =>
    apiClient.post<LoginResponse>('/user/login', data).then((r) => r.data),

  getAll: () =>
    apiClient.get<GetUser[]>('/user').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<GetUser>(`/user/get-by-id/${id}`).then((r) => r.data),

  update: (id: string, data: UpdateUser) =>
    apiClient.put(`/user/${id}`, data).then((r) => r.data),

  forgotPassword: (email: string) =>
    apiClient.post<string>(`/user/forgot-password?email=${encodeURIComponent(email)}`).then((r) => r.data),

  updateActivation: (id: string, isActive: boolean) =>
    apiClient.put(`/user/update-user-activation/${id}?isActive=${isActive}`).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/user/${id}`).then((r) => r.data),
};
