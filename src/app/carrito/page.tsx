'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCarritoStore } from '@/store/carrito';
import { CarritoItem } from '@/components/carrito/CarritoItem';
import { ResumenCarrito } from '@/components/carrito/ResumenCarrito';
import { Button } from '@/components/ui/Button';

export default function CarritoPage() {
  const {
    carrito,
    isLoading,
    initCarrito,
    modificarCantidad,
    eliminarProducto,
    iniciarCheckout,
  } = useCarritoStore();
  const router = useRouter();

  useEffect(() => {
    if (!carrito) {
      initCarrito();
    }
  }, [carrito, initCarrito]);

  const handleProcederCheckout = async () => {
    await iniciarCheckout();
    router.push('/checkout');
  };

  if (!carrito) {
    return (
      <div
        className="container"
        style={{ textAlign: 'center', padding: '4rem 0' }}
      >
        <h1>Tu carrito está vacío</h1>
        <p style={{ color: 'var(--foreground-muted)', margin: '1rem 0 2rem' }}>
          Explora nuestro catálogo y encuentra productos increíbles
        </p>
        <Link href="/productos">
          <Button>Ver Catálogo</Button>
        </Link>
      </div>
    );
  }

  const items = Array.isArray(carrito.items) ? carrito.items : [];

  return (
    <div className="container">
      <section className="page-hero">
        <h1 className="page-hero__title">Tu Carrito</h1>
        <p className="page-hero__subtitle">
          {items.length} producto{items.length !== 1 ? 's' : ''} en tu carrito
        </p>
      </section>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h2>Tu carrito está vacío</h2>
          <p
            style={{ color: 'var(--foreground-muted)', margin: '1rem 0 2rem' }}
          >
            Agrega productos para continuar
          </p>
          <Link href="/productos">
            <Button>Ver Catálogo</Button>
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 380px',
            gap: '3rem',
            alignItems: 'start',
          }}
        >
          <div>
            {items.map((item) => (
              <CarritoItem
                key={item.id}
                item={item}
                onModificarCantidad={modificarCantidad}
                onEliminar={eliminarProducto}
              />
            ))}
          </div>

          <div
            style={{
              position: 'sticky',
              top: 'calc(var(--header-height) + 2rem)',
            }}
          >
            <ResumenCarrito
              items={items}
              onProcederCheckout={handleProcederCheckout}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
}
