import { apiClient } from './client';
import type { CreateIntention, GetIntention } from '@/types/api';

export const intentionService = {
  create: (data: CreateIntention) =>
    apiClient.post<CreateIntention>('/intention', data).then((r) => r.data),

  getAll: () =>
    apiClient.get<GetIntention[]>('/intention').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<GetIntention>(`/intention/get-by-id/${id}`).then((r) => r.data),

  getByUser: (userId: string) =>
    apiClient.get<GetIntention[]>(`/intention/get-by-user/${userId}`).then((r) => r.data),

  update: (id: string, data: Partial<CreateIntention>) =>
    apiClient.put(`/intention/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/intention/${id}`).then((r) => r.data),
};
