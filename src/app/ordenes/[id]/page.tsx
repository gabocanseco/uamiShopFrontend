'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Orden, Money, DireccionEnvio } from '@/types';
import { ordenesService } from '@/lib/ordenes';
import { Button } from '@/components/ui/Button';

const ESTADO_LABELS: Record<
  string,
  { label: string; color: string; step: number }
> = {
  pendiente: { label: 'Pendiente', color: 'yellow', step: 1 },
  confirmada: { label: 'Confirmada', color: 'blue', step: 2 },
  pagada: { label: 'Pagada', color: 'green', step: 3 },
  en_proceso: { label: 'En Proceso', color: 'blue', step: 4 },
  enviada: { label: 'Enviada', color: 'purple', step: 5 },
  entregada: { label: 'Entregada', color: 'green', step: 6 },
  cancelada: { label: 'Cancelada', color: 'red', step: 0 },
};

export default function OrdenDetallePage() {
  const params = useParams();
  const router = useRouter();
  const [orden, setOrden] = useState<Orden | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadOrden = async () => {
      if (!params.id) return;
      try {
        const data = await ordenesService.getOrden(params.id as string);
        setOrden(data);
      } catch (error) {
        console.error('Error cargando orden:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadOrden();
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="loading__spinner" />
        </div>
      </div>
    );
  }

  if (!orden) {
    return (
      <div
        className="container"
        style={{ textAlign: 'center', padding: '4rem 0' }}
      >
        <h1>Orden no encontrada</h1>
        <Link href="/ordenes">
          <Button className="mt-4">Ver Mis Pedidos</Button>
        </Link>
      </div>
    );
  }

  const total = orden.total as Money;
  const totalNum =
    typeof total.cantidad === 'string'
      ? parseFloat(total.cantidad)
      : total.cantidad;
  const moneda = total.moneda || 'MXN';
  const direccion = orden.direccionEnvio as DireccionEnvio;
  const estadoInfo = ESTADO_LABELS[orden.estado] || {
    label: orden.estado,
    color: 'gray',
    step: 0,
  };

  const items = Array.isArray(orden.items) ? orden.items : [];

  return (
    <div className="container">
      <Link
        href="/ordenes"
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
        Volver a Mis Pedidos
      </Link>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '2rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 600 }}>
            Pedido #{orden.numeroOrden}
          </h1>
          <p style={{ color: 'var(--foreground-muted)', marginTop: '0.25rem' }}>
            {new Date(orden.fechaCreacion).toLocaleDateString('es-MX', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
        <span
          className={`orden-card__badge orden-card__badge--${estadoInfo.color}`}
        >
          {estadoInfo.label}
        </span>
      </div>

      {orden.estado !== 'cancelada' && orden.estado !== 'entregada' && (
        <div
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          <h3
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
            }}
          >
            Estado del Pedido
          </h3>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '20px',
                right: '20px',
                height: '2px',
                background: 'var(--border-light)',
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '20px',
                height: '2px',
                background: 'var(--success)',
                zIndex: 1,
                width: `${((estadoInfo.step - 1) / 5) * 100}%`,
                transition: 'width 0.3s ease',
              }}
            />

            {[
              'Pendiente',
              'Confirmada',
              'Pagada',
              'En Proceso',
              'Enviada',
              'Entregada',
            ].map((label, idx) => {
              const step = idx + 1;
              const isActive = step <= estadoInfo.step;
              const isCurrent = step === estadoInfo.step;

              return (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: isActive
                        ? 'var(--success)'
                        : 'var(--border-light)',
                      border: isCurrent ? '3px solid var(--success)' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {isActive && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: isActive
                        ? 'var(--foreground)'
                        : 'var(--foreground-muted)',
                      textAlign: 'center',
                    }}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 350px',
          gap: '2rem',
        }}
      >
        <div>
          <div
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <h3
              style={{
                fontSize: '1.125rem',
                fontWeight: 600,
                marginBottom: '1rem',
              }}
            >
              Productos
            </h3>

            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '1rem 0',
                  borderBottom: '1px solid var(--border-light)',
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    background: 'var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    color: 'var(--foreground-muted)',
                  }}
                >
                  {item.productoRef.nombreProducto.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 500, marginBottom: '0.25rem' }}>
                    {item.productoRef.nombreProducto}
                  </h4>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--foreground-muted)',
                    }}
                  >
                    SKU: {item.productoRef.sku}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--foreground-muted)',
                      }}
                    >
                      Cantidad: {item.cantidad}
                    </span>
                    <span style={{ fontWeight: 500 }}>
                      $
                      {(
                        (typeof item.precioUnitario.cantidad === 'string'
                          ? parseFloat(item.precioUnitario.cantidad)
                          : item.precioUnitario.cantidad) * item.cantidad
                      ).toFixed(2)}{' '}
                      {moneda}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {direccion && (
            <div
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
              }}
            >
              <h3
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  marginBottom: '1rem',
                }}
              >
                Dirección de Envío
              </h3>
              <p style={{ lineHeight: 1.6 }}>
                {direccion.calle} {direccion.numeroExterior}
                {direccion.numeroInterior && `, ${direccion.numeroInterior}`}
                <br />
                {direccion.colonia}
                <br />
                {direccion.ciudad}, {direccion.estado} {direccion.codigoPostal}
                <br />
                {direccion.pais}
              </p>
              {direccion.referencias && (
                <p
                  style={{
                    marginTop: '0.75rem',
                    fontSize: '0.875rem',
                    color: 'var(--foreground-muted)',
                  }}
                >
                  <strong>Referencias:</strong> {direccion.referencias}
                </p>
              )}
            </div>
          )}
        </div>

        <div>
          <div
            className="resumen-carrito"
            style={{
              position: 'sticky',
              top: 'calc(var(--header-height) + 2rem)',
            }}
          >
            <h3 className="resumen-carrito__title">Resumen</h3>

            <div className="resumen-carrito__row">
              <span>Subtotal</span>
              <span>
                $
                {(typeof orden.subtotal?.cantidad === 'string'
                  ? parseFloat(orden.subtotal.cantidad)
                  : orden.subtotal?.cantidad || 0
                ).toFixed(2)}{' '}
                {moneda}
              </span>
            </div>

            <div className="resumen-carrito__row">
              <span>Descuento</span>
              <span>
                -$
                {(typeof orden.descuento?.cantidad === 'string'
                  ? parseFloat(orden.descuento.cantidad)
                  : orden.descuento?.cantidad || 0
                ).toFixed(2)}{' '}
                {moneda}
              </span>
            </div>

            <div className="resumen-carrito__row">
              <span>Envío</span>
              <span>Gratis</span>
            </div>

            <div className="resumen-carrito__divider" />

            <div className="resumen-carrito__row resumen-carrito__row--total">
              <span>Total</span>
              <span>
                ${totalNum.toFixed(2)} {moneda}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
