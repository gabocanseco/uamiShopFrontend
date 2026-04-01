import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Carrito, Producto, Money } from '@/types';
import { ventasService } from '@/lib/ventas';
import { clienteService } from '@/lib/cliente';

interface CarritoState {
  clienteId: string;
  carrito: Carrito | null;
  isLoading: boolean;
  error: string | null;

  initCarrito: () => Promise<void>;
  agregarProducto: (producto: Producto, cantidad: number) => Promise<void>;
  modificarCantidad: (productoId: string, cantidad: number) => Promise<void>;
  eliminarProducto: (productoId: string) => Promise<void>;
  vaciarCarrito: () => Promise<void>;
  iniciarCheckout: () => Promise<void>;
  completarCheckout: () => Promise<void>;
}

export const useCarritoStore = create<CarritoState>()(
  persist(
    (set, get) => ({
      clienteId: '',
      carrito: null,
      isLoading: false,
      error: null,

      initCarrito: async () => {
        const { clienteId } = get();
        set({ isLoading: true, error: null });
        try {
          let currentClienteId = clienteId;

          if (!currentClienteId) {
            const cliente = await clienteService.getOrCreateCliente();
            currentClienteId = cliente.id;
          }

          set({ clienteId: currentClienteId });

          const carrito = await ventasService.crearCarrito(currentClienteId);
          set({ carrito, isLoading: false });
        } catch (error) {
          console.error('Error initializing cart:', error);
          set({ error: 'Error al inicializar el carrito', isLoading: false });
        }
      },

      agregarProducto: async (producto: Producto, cantidad: number) => {
        const { carrito, clienteId } = get();

        if (!carrito) {
          await get().initCarrito();
        }

        const currentCarrito = get().carrito;
        if (!currentCarrito) return;

        set({ isLoading: true, error: null });
        try {
          const precio = (producto.precio as Money) || {
            cantidad: 0,
            moneda: 'MXN',
          };
          const precioNumero =
            typeof precio.cantidad === 'string'
              ? parseFloat(precio.cantidad)
              : precio.cantidad;

          const updated = await ventasService.agregarProducto(
            currentCarrito.id,
            {
              productoRef: {
                productoId: producto.id,
                nombreProducto: producto.nombre,
                sku: producto.id.slice(0, 8),
              },
              cantidad,
              precioUnitario: precioNumero,
            },
          );
          set({ carrito: updated, isLoading: false });
        } catch (error) {
          console.error('Error adding product:', error);
          set({ error: 'Error al agregar producto', isLoading: false });
        }
      },

      modificarCantidad: async (productoId: string, cantidad: number) => {
        const { carrito } = get();
        if (!carrito) return;

        set({ isLoading: true, error: null });
        try {
          const updated = await ventasService.modificarCantidad(
            carrito.id,
            productoId,
            cantidad,
          );
          set({ carrito: updated, isLoading: false });
        } catch (error) {
          console.error('Error modifying quantity:', error);
          set({ error: 'Error al modificar cantidad', isLoading: false });
        }
      },

      eliminarProducto: async (productoId: string) => {
        const { carrito } = get();
        if (!carrito) return;

        set({ isLoading: true, error: null });
        try {
          const updated = await ventasService.eliminarProducto(
            carrito.id,
            productoId,
          );
          set({ carrito: updated, isLoading: false });
        } catch (error) {
          console.error('Error removing product:', error);
          set({ error: 'Error al eliminar producto', isLoading: false });
        }
      },

      vaciarCarrito: async () => {
        const { carrito } = get();
        if (!carrito) return;

        set({ isLoading: true, error: null });
        try {
          const updated = await ventasService.vaciarCarrito(carrito.id);
          set({ carrito: updated, isLoading: false });
        } catch (error) {
          console.error('Error clearing cart:', error);
          set({ error: 'Error al vaciar carrito', isLoading: false });
        }
      },

      iniciarCheckout: async () => {
        const { carrito } = get();
        if (!carrito) return;

        set({ isLoading: true, error: null });
        try {
          const updated = await ventasService.iniciarCheckout(carrito.id);
          set({ carrito: updated, isLoading: false });
        } catch (error) {
          console.error('Error starting checkout:', error);

          const status = (error as any)?.response?.status;
          const message = (error as any)?.response?.data?.message;

          if (status === 422) {
            set({
              error:
                typeof message === 'string'
                  ? `Error al iniciar checkout: ${message}`
                  : 'No se puede iniciar checkout con el estado actual del carrito',
              isLoading: false,
            });
          } else {
            set({ error: 'Error al iniciar checkout', isLoading: false });
          }
        }
      },

      completarCheckout: async () => {
        const { carrito } = get();
        if (!carrito) return;

        set({ isLoading: true, error: null });
        try {
          const updated = await ventasService.completarCheckout(carrito.id);
          set({ carrito: updated, isLoading: false });
        } catch (error) {
          console.error('Error completing checkout:', error);
          set({ error: 'Error al completar checkout', isLoading: false });
        }
      },
    }),
    {
      name: 'uami-carrito',
      partialize: (state) => ({
        clienteId: state.clienteId,
        carrito: state.carrito,
      }),
    },
  ),
);
