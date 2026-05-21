import { apiClient } from './client';
import type { CreateFinancialCapacity, GetFinancialCapacity } from '@/types/api';

export const financialCapacityService = {
  create: (data: CreateFinancialCapacity) =>
    apiClient.post<CreateFinancialCapacity>('/financialcapacity', data).then((r) => r.data),

  getAll: () =>
    apiClient.get<GetFinancialCapacity[]>('/financialcapacity').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<GetFinancialCapacity>(`/financialcapacity/get-by-id/${id}`).then((r) => r.data),

  getByUser: (userId: string) =>
    apiClient.get<GetFinancialCapacity[]>(`/financialcapacity/get-by-user/${userId}`).then((r) => r.data),

  update: (id: string, data: Partial<CreateFinancialCapacity>) =>
    apiClient.put(`/financialcapacity/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/financialcapacity/${id}`).then((r) => r.data),
};
