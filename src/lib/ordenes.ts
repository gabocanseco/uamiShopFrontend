import { apiClient } from './api';
import { Orden, DireccionEnvio, ResumenPago } from '@/types';

interface OrdenDesdeCarritoRequest {
  direccionEnvio: DireccionEnvio;
  resumenPago: ResumenPago;
}

interface ReferenciaExternalsDto {
  referenciaExterna: string;
}

interface InfoEnvioDto {
  empresa?: string;
  numeroRastreo?: string;
}

interface MotivoDto {
  motivo: string;
}

export const ordenesService = {
  async getOrdenes(): Promise<Orden[]> {
    const { data } = await apiClient.get<Orden[]>('/ordenes');
    return data;
  },

  async getOrden(id: string): Promise<Orden> {
    const { data } = await apiClient.get<Orden>(`/ordenes/${id}`);
    return data;
  },

  async crearDesdeCarrito(
    carritoId: string,
    request: OrdenDesdeCarritoRequest,
  ): Promise<Orden> {
    const { data } = await apiClient.post<Orden>(
      `/ordenes/${carritoId}`,
      request,
    );
    return data;
  },

  async confirmarOrden(ordenId: string): Promise<Orden> {
    const { data } = await apiClient.post<Orden>(
      `/ordenes/${ordenId}/confirmar`,
    );
    return data;
  },

  async procesarPago(ordenId: string, referencia: string): Promise<Orden> {
    const { data } = await apiClient.post<Orden>(
      `/ordenes/${ordenId}/procesar`,
      { referenciaExterna: referencia } as ReferenciaExternalsDto,
    );
    return data;
  },

  async marcarEnProceso(ordenId: string): Promise<Orden> {
    const { data } = await apiClient.post<Orden>(
      `/ordenes/${ordenId}/enproceso`,
    );
    return data;
  },

  async marcarEnviada(
    ordenId: string,
    infoEnvio: InfoEnvioDto,
  ): Promise<Orden> {
    const { data } = await apiClient.post<Orden>(
      `/ordenes/${ordenId}/enviada`,
      infoEnvio,
    );
    return data;
  },

  async marcarEntregada(ordenId: string): Promise<Orden> {
    const { data } = await apiClient.post<Orden>(
      `/ordenes/${ordenId}/entregada`,
    );
    return data;
  },

  async cancelarOrden(ordenId: string, motivo: string): Promise<Orden> {
    const { data } = await apiClient.post<Orden>(
      `/ordenes/${ordenId}/cancelar`,
      { motivo } as MotivoDto,
    );
    return data;
  },
};
