import { apiClient } from './client';
import type { CreateCondition, GetCondition } from '@/types/api';

export const conditionService = {
  create: (data: CreateCondition) =>
    apiClient.post<CreateCondition>('/condition', data).then((r) => r.data),

  getAll: () =>
    apiClient.get<GetCondition[]>('/condition').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<GetCondition>(`/condition/get-by-id/${id}`).then((r) => r.data),

  getByUser: (userId: string) =>
    apiClient.get<GetCondition[]>(`/condition/get-by-user/${userId}`).then((r) => r.data),

  update: (id: string, data: Partial<CreateCondition>) =>
    apiClient.put(`/condition/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/condition/${id}`).then((r) => r.data),
};
