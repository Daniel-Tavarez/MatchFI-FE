import { apiClient } from './client';
import type { CreateRequestedProduct, GetRequestedProduct } from '@/types/api';

export const requestedProductService = {
  create: (data: CreateRequestedProduct) =>
    apiClient.post<CreateRequestedProduct>('/requestedproduct', data).then((r) => r.data),

  getAll: () =>
    apiClient.get<GetRequestedProduct[]>('/requestedproduct').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<GetRequestedProduct>(`/requestedproduct/get-by-id/${id}`).then((r) => r.data),

  getByUser: (userId: string) =>
    apiClient.get<GetRequestedProduct[]>(`/requestedproduct/get-by-user/${userId}`).then((r) => r.data),

  update: (id: string, data: Partial<CreateRequestedProduct>) =>
    apiClient.put(`/requestedproduct/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/requestedproduct/${id}`).then((r) => r.data),
};
