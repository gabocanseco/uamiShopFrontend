'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Producto, Money } from '@/types';
import { catalogoService } from '@/lib/catalogo';
import { useCarritoStore } from '@/store/carrito';
import { Button } from '@/components/ui/Button';

export default function ProductoDetallePage() {
  const params = useParams();
  const [producto, setProducto] = useState<Producto | null>(null);
  const [cantidad, setCantidad] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [agregando, setAgregando] = useState(false);
  const { agregarProducto } = useCarritoStore();

  useEffect(() => {
    const loadProducto = async () => {
      if (!params.id) return;
      try {
        const data = await catalogoService.getProducto(params.id as string);
        setProducto(data);
      } catch (error) {
        console.error('Error cargando producto:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducto();
  }, [params.id]);

  const handleAgregarAlCarrito = async () => {
    if (!producto) return;
    setAgregando(true);
    await agregarProducto(producto, cantidad);
    setAgregando(false);
  };

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="loading__spinner" />
        </div>
      </div>
    );
  }

  if (!producto) {
    return (
      <div
        className="container"
        style={{ textAlign: 'center', padding: '4rem 0' }}
      >
        <h1>Producto no encontrado</h1>
        <Link href="/productos">
          <Button className="mt-4">Volver al Catálogo</Button>
        </Link>
      </div>
    );
  }

  const precio = (producto.precio as Money) || { cantidad: 0, moneda: 'MXN' };
  const precioNumero =
    typeof precio.cantidad === 'string'
      ? parseFloat(precio.cantidad)
      : precio.cantidad;
  const moneda = precio.moneda || 'MXN';
  const imagenPrincipal =
    producto.imagenes?.[0]?.url || '/placeholder-producto.jpg';

  return (
    <div className="container">
      <Link
        href="/productos"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--foreground-muted)',
          marginBottom: '2rem',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Volver al Catálogo
      </Link>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '3rem',
        }}
      >
        <div
          style={{
            position: 'relative',
            aspectRatio: '1',
            background: 'var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}
        >
          <Image
            src={imagenPrincipal}
            alt={producto.nombre}
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
          {!producto.disponible && (
            <div
              style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                background: 'var(--foreground)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              Agotado
            </div>
          )}
        </div>

        <div
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          <div>
            <h1
              style={{
                fontSize: '2rem',
                fontWeight: 600,
                marginBottom: '0.5rem',
              }}
            >
              {producto.nombre}
            </h1>
            <p
              style={{ color: 'var(--foreground-muted)', fontSize: '1.125rem' }}
            >
              {producto.descripcion}
            </p>
          </div>

          <div style={{ fontSize: '2rem', fontWeight: 600 }}>
            ${precioNumero.toFixed(2)}{' '}
            <span
              style={{
                fontSize: '1rem',
                fontWeight: 400,
                color: 'var(--foreground-muted)',
              }}
            >
              {moneda}
            </span>
          </div>

          {producto.disponible && (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.25rem',
                }}
              >
                <button
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  style={{
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontSize: '1.25rem',
                  }}
                >
                  -
                </button>
                <span
                  style={{
                    minWidth: '2.5rem',
                    textAlign: 'center',
                    fontWeight: 500,
                  }}
                >
                  {cantidad}
                </span>
                <button
                  onClick={() => setCantidad(cantidad + 1)}
                  style={{
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontSize: '1.25rem',
                  }}
                >
                  +
                </button>
              </div>

              <Button
                onClick={handleAgregarAlCarrito}
                isLoading={agregando}
                style={{ flex: 1 }}
              >
                Agregar al Carrito
              </Button>
            </div>
          )}

          {producto.imagenes && producto.imagenes.length > 1 && (
            <div style={{ marginTop: '1rem' }}>
              <h3
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Galería
              </h3>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {producto.imagenes.map((img, idx) => (
                  <div
                    key={img.id}
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      position: 'relative',
                      border:
                        idx === 0
                          ? '2px solid var(--primary)'
                          : '2px solid transparent',
                    }}
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
