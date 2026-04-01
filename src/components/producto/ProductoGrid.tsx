'use client';

import { Producto } from '@/types';
import { ProductoCard } from './ProductoCard';

interface ProductoGridProps {
  productos: Producto[];
  onAgregarAlCarrito?: (producto: Producto) => void;
}

export function ProductoGrid({
  productos,
  onAgregarAlCarrito,
}: ProductoGridProps) {
  if (productos.length === 0) {
    return (
      <div className="producto-grid__empty">
        <p>No se encontraron productos.</p>
      </div>
    );
  }

  return (
    <div className="producto-grid">
      {productos.map((producto, index) => (
        <ProductoCard
          key={producto.id ?? `producto-${index}`}
          producto={producto}
          onAgregarAlCarrito={onAgregarAlCarrito}
        />
      ))}
    </div>
  );
}
