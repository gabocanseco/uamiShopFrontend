export interface Money {
  cantidad: number;
  moneda: string;
}

export interface Imagen {
  id: string;
  url: string;
  alt: string;
  orden: number;
}

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: Money;
  categoriaId: string;
  disponible: boolean;
  fechaCreacion: Date;
  imagenes: Imagen[];
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
}

export interface ProductoRef {
  productoId: string;
  nombreProducto: string;
  sku: string;
}

export interface ItemCarrito {
  id: string;
  productoRef: ProductoRef;
  cantidad: number;
  precioUnitario: Money;
}

export interface Carrito {
  id: string;
  clienteId: string;
  items: ItemCarrito[];
  descuentos: Money[];
  estado: 'activo' | 'abandonado' | 'checkout' | 'completado' | 'EN_CHECKOUT';
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

export interface DireccionEnvio {
  nombreDestinatario: string;
  telefono: string;
  instrucciones: string;
  calle: string;
  numeroExterior: string;
  numeroInterior?: string;
  colonia: string;
  ciudad: string;
  estado: string;
  codigoPostal: string;
  pais: string;
  referencias?: string;
}

export interface ResumenPago {
  metodoPago: string;
  subtotal: Money;
  descuento: Money;
  costoEnvio: Money;
  total: Money;
}

export interface HistorialEstado {
  estado: string;
  fecha: Date;
  nota?: string;
}

export interface InfoEnvio {
  empresa?: string;
  numeroRastreo?: string;
  fechaEstimadaEntrega?: Date;
}

export interface Orden {
  id: string;
  numeroOrden: string;
  clienteId: string;
  items: ItemCarrito[];
  direccionEnvio: DireccionEnvio;
  resumenPago: ResumenPago;
  subtotal: Money;
  descuento: Money;
  total: Money;
  estado:
    | 'pendiente'
    | 'confirmada'
    | 'pagada'
    | 'en_proceso'
    | 'enviada'
    | 'entregada'
    | 'cancelada';
  fechaCreacion: Date;
  historialEstados: HistorialEstado[];
  infoEnvio?: InfoEnvio;
}
