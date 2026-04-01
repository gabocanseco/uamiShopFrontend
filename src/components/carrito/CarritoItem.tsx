'use client';

import Image from 'next/image';
import { ItemCarrito, Money } from '@/types';

interface CarritoItemProps {
  item: ItemCarrito;
  onModificarCantidad: (productoId: string, cantidad: number) => void;
  onEliminar: (productoId: string) => void;
}

export function CarritoItem({
  item,
  onModificarCantidad,
  onEliminar,
}: CarritoItemProps) {
  const precio = item.precioUnitario as Money;
  const precioNumero =
    typeof precio.cantidad === 'string'
      ? parseFloat(precio.cantidad)
      : precio.cantidad;
  const moneda = precio.moneda || 'MXN';
  const subtotal = precioNumero * item.cantidad;

  return (
    <div className="carrito-item">
      <div className="carrito-item__image">
        <div className="carrito-item__placeholder">
          <span>{item.productoRef.nombreProducto.charAt(0)}</span>
        </div>
      </div>

      <div className="carrito-item__details">
        <h3 className="carrito-item__title">
          {item.productoRef.nombreProducto}
        </h3>
        <p className="carrito-item__sku">SKU: {item.productoRef.sku}</p>
        <p className="carrito-item__price">
          ${precioNumero.toFixed(2)} {moneda}
        </p>
      </div>

      <div className="carrito-item__quantity">
        <button
          className="carrito-item__qty-btn"
          onClick={() =>
            onModificarCantidad(item.productoRef.productoId, item.cantidad - 1)
          }
          disabled={item.cantidad <= 1}
        >
          -
        </button>
        <span className="carrito-item__qty-value">{item.cantidad}</span>
        <button
          className="carrito-item__qty-btn"
          onClick={() =>
            onModificarCantidad(item.productoRef.productoId, item.cantidad + 1)
          }
        >
          +
        </button>
      </div>

      <div className="carrito-item__subtotal">
        <span className="carrito-item__subtotal-value">
          ${subtotal.toFixed(2)}
        </span>
      </div>

      <button
        className="carrito-item__remove"
        onClick={() => onEliminar(item.productoRef.productoId)}
        aria-label="Eliminar producto"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
