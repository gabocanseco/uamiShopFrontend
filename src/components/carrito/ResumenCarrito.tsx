'use client';

import { Money } from '@/types';

interface ResumenCarritoProps {
  items: { cantidad: number; precioUnitario: Money }[];
  onProcederCheckout: () => void;
  isLoading?: boolean;
}

export function ResumenCarrito({
  items,
  onProcederCheckout,
  isLoading,
}: ResumenCarritoProps) {
  const subtotal = items.reduce((sum, item) => {
    const precio = item.precioUnitario as Money;
    const precioNumero =
      typeof precio.cantidad === 'string'
        ? parseFloat(precio.cantidad)
        : precio.cantidad;
    return sum + precioNumero * item.cantidad;
  }, 0);

  return (
    <div className="resumen-carrito">
      <h3 className="resumen-carrito__title">Resumen del Pedido</h3>

      <div className="resumen-carrito__row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)} MXN</span>
      </div>

      <div className="resumen-carrito__row">
        <span>Envío</span>
        <span>Calculado en checkout</span>
      </div>

      <div className="resumen-carrito__divider" />

      <div className="resumen-carrito__row resumen-carrito__row--total">
        <span>Total</span>
        <span>${subtotal.toFixed(2)} MXN</span>
      </div>

      <button
        className="resumen-carrito__button"
        onClick={onProcederCheckout}
        disabled={isLoading || items.length === 0}
      >
        {isLoading ? 'Procesando...' : 'Proceder al Checkout'}
      </button>
    </div>
  );
}
