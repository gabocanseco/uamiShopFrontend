import { apiClient } from './api';
import { Producto, Categoria } from '@/types';

export const catalogoService = {
  async getProductos(): Promise<Producto[]> {
    const { data } = await apiClient.get<Producto[]>('/productos');
    return data;
  },

  async getProducto(id: string): Promise<Producto> {
    const { data } = await apiClient.get<Producto>(`/productos/${id}`);
    return data;
  },

  async getProductosMasVendidos(limit = 10): Promise<Producto[]> {
    const { data } = await apiClient.get<Producto[]>(
      '/productos/mas-vendidos',
      {
        params: { limit },
      },
    );
    return data;
  },

  async getCategorias(): Promise<Categoria[]> {
    const { data } = await apiClient.get<Categoria[]>('/categorias');
    return data;
  },

  async getCategoria(id: string): Promise<Categoria> {
    const { data } = await apiClient.get<Categoria>(`/categorias/${id}`);
    return data;
  },
};
