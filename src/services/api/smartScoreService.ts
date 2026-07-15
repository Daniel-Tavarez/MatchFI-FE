import { apiClient } from './client';
import type { GetSmartScoreFinalScore } from '@/types/api';

export const smartScoreService = {
  /**
   * Orquesta el cálculo del SmartScore para un usuario: toma sus registros
   * más recientes (producto, capacidad, condiciones, intención), asegura la
   * configuración de pesos y devuelve el puntaje final calculado.
   */
  generate: (userId: string) =>
    apiClient
      .post<GetSmartScoreFinalScore>(`/smartscore/generate/${userId}`)
      .then((r) => r.data),

  /** Consulta el puntaje final ya calculado de un usuario. */
  getFinalScore: (userId: string) =>
    apiClient
      .get<GetSmartScoreFinalScore>(`/smartscore/final-score/${userId}`)
      .then((r) => r.data),
};
