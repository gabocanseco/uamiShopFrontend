import { apiClient } from './api';

export interface EstadisticasResumen {
  totalVentas: number;
  totalOrdenes: number;
  ordenesCompletadas: number;
  ordenesPendientes: number;
  ordenesCanceladas: number;
}

export interface EstadisticasCarrito {
  vecesAgregadoAlCarrito: number;
}

export interface VentaPorPeriodo {
  fecha: string;
  total: number;
}

export interface OrdenPorEstado {
  estado: string;
  cantidad: number;
}

export interface ProductoTop {
  productoId: string;
  nombre: string;
  cantidadVendida: number;
  ingresos: number;
}

export interface EstadisticasClientes {
  totalClientes: number;
  clientesNuevos: number;
  clientesRecurrentes: number;
}

export const estadisticasApi = {
  obtenerResumen: async (): Promise<EstadisticasResumen> => {
    const { data } = await apiClient.get('/ordenes/estadisticas/resumen');
    return data;
  },

  obtenerVentasPorPeriodo: async (
    periodo: 'dia' | 'semana' | 'mes' = 'dia',
  ): Promise<VentaPorPeriodo[]> => {
    const { data } = await apiClient.get(
      `/ordenes/estadisticas/ventas?periodo=${periodo}`,
    );
    return data;
  },

  obtenerOrdenesPorEstado: async (): Promise<OrdenPorEstado[]> => {
    const { data } = await apiClient.get(
      '/ordenes/estadisticas/ordenes-por-estado',
    );
    return data;
  },

  obtenerProductosTop: async (limit: number = 5): Promise<ProductoTop[]> => {
    const { data } = await apiClient.get(
      `/ordenes/estadisticas/productos-top?limit=${limit}`,
    );
    return data;
  },

  obtenerVecesAgregadoAlCarrito: async (): Promise<EstadisticasCarrito> => {
    const { data } = await apiClient.get(
      '/carritos/estadisticas/veces-agregado',
    );
    return data;
  },

  obtenerEstadisticasClientes: async (): Promise<EstadisticasClientes> => {
    const { data } = await apiClient.get('/ordenes/estadisticas/clientes');
    return data;
  },
};

export const formatCurrency = (cents: number): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(cents / 100);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-MX').format(num);
};
