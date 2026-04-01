import { apiClient } from './api';
import { Carrito, Money } from '@/types';

interface AgregarProductoRequest {
  productoRef: {
    productoId: string;
    nombreProducto: string;
    sku: string;
  };
  cantidad: number;
  precioUnitario: number;
}

export const ventasService = {
  async crearCarrito(clienteId: string): Promise<Carrito> {
    const { data } = await apiClient.post<Carrito>(`/carritos/${clienteId}`);
    return data;
  },

  async getCarrito(carritoId: string): Promise<Carrito> {
    const { data } = await apiClient.get<Carrito>(`/carritos/${carritoId}`);
    return data;
  },

  async agregarProducto(
    carritoId: string,
    producto: AgregarProductoRequest,
  ): Promise<Carrito> {
    const { data } = await apiClient.post<Carrito>(
      `/carritos/${carritoId}/productos`,
      producto,
    );
    return data;
  },

  async modificarCantidad(
    carritoId: string,
    productoId: string,
    cantidad: number,
  ): Promise<Carrito> {
    const { data } = await apiClient.put<Carrito>(
      `/carritos/${carritoId}/productos/${productoId}`,
      { cantidad },
    );
    return data;
  },

  async eliminarProducto(
    carritoId: string,
    productoId: string,
  ): Promise<Carrito> {
    const { data } = await apiClient.delete<Carrito>(
      `/carritos/${carritoId}/productos/${productoId}`,
    );
    return data;
  },

  async vaciarCarrito(carritoId: string): Promise<Carrito> {
    const { data } = await apiClient.delete<Carrito>(
      `/carritos/${carritoId}/productos`,
    );
    return data;
  },

  async iniciarCheckout(carritoId: string): Promise<Carrito> {
    const { data } = await apiClient.post<Carrito>(
      `/carritos/${carritoId}/checkout`,
    );
    return data;
  },

  async completarCheckout(carritoId: string): Promise<Carrito> {
    const { data } = await apiClient.post<Carrito>(
      `/carritos/${carritoId}/completar`,
    );
    return data;
  },

  async abandonarCarrito(carritoId: string): Promise<Carrito> {
    const { data } = await apiClient.post<Carrito>(
      `/carritos/${carritoId}/abandonar`,
    );
    return data;
  },
};
