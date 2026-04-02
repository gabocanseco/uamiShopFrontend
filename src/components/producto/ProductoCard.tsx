'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Producto, Money } from '@/types';
import { Card } from '@/components/ui/Card';

interface ProductoCardProps {
  producto: Producto;
  onAgregarAlCarrito?: (producto: Producto) => void;
}

export function ProductoCard({
  producto,
  onAgregarAlCarrito,
}: ProductoCardProps) {
  const precio = (producto.precio as Money) || { cantidad: 0, moneda: 'MXN' };
  const precioNumero =
    typeof precio.cantidad === 'string'
      ? parseFloat(precio.cantidad)
      : precio.cantidad;
  const moneda = precio.moneda || 'MXN';

  const imagenPrincipal =
    producto.imagenes?.[0]?.url || '/placeholder-producto.jpg';

  return (
    <Card className="producto-card" hover>
      <Link href={`/productos/${producto.id}`} className="producto-card__link">
        <div className="producto-card__image-wrapper">
          <Image
            src={imagenPrincipal}
            alt={producto.nombre || 'Imagen del producto'}
            fill
            className="producto-card__image"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            loading="eager"
          />
          {!producto.disponible && (
            <div className="producto-card__badge producto-card__badge--agotado">
              Agotado
            </div>
          )}
        </div>

        <div className="producto-card__content">
          <h3 className="producto-card__title">{producto.nombre}</h3>
          <p className="producto-card__description">
            {producto.descripcion?.length > 80
              ? producto.descripcion.slice(0, 80) + '...'
              : producto.descripcion}
          </p>
          <div className="producto-card__footer">
            <span className="producto-card__price">
              ${precioNumero.toFixed(2)} {moneda}
            </span>
          </div>
        </div>
      </Link>

      {onAgregarAlCarrito && producto.disponible && (
        <button
          className="producto-card__button"
          onClick={(e) => {
            e.preventDefault();
            onAgregarAlCarrito(producto);
          }}
        >
          Agregar al Carrito
        </button>
      )}
    </Card>
  );
}
