import { apiClient } from './api';

export interface Cliente {
  id: string;
  email?: string;
  nombre?: string;
  telefono?: string;
  fechaCreacion: Date;
}

export const clienteService = {
  async getOrCreateCliente(): Promise<Cliente> {
    const { data } = await apiClient.post<Cliente>('/clientes');
    return data;
  },

  async getCliente(id: string): Promise<Cliente> {
    const { data } = await apiClient.get<Cliente>(`/clientes/${id}`);
    return data;
  },
};
