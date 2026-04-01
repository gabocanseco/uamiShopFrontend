'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Orden } from '@/types';
import { ordenesService } from '@/lib/ordenes';
import { OrdenCard } from '@/components/orden/OrdenCard';
import { Button } from '@/components/ui/Button';

function OrdenesContent() {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    }
  }, [searchParams]);

  useEffect(() => {
    const loadOrdenes = async () => {
      try {
        const data = await ordenesService.getOrdenes();
        setOrdenes(data);
      } catch (error) {
        console.error('Error cargando órdenes:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadOrdenes();
  }, []);

  return (
    <>
      {success && (
        <div
          style={{
            background: '#dcfce7',
            color: 'var(--success)',
            padding: '1rem 1.5rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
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
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>¡Tu pedido ha sido creado exitosamente!</span>
        </div>
      )}

      {isLoading ? (
        <div className="loading">
          <div className="loading__spinner" />
        </div>
      ) : ordenes.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h2 style={{ marginBottom: '1rem' }}>No tienes pedidos aún</h2>
          <p style={{ color: 'var(--foreground-muted)', marginBottom: '2rem' }}>
            Realiza tu primera compra en UAMI Shop
          </p>
          <Link href="/productos">
            <Button>Explorar Productos</Button>
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {ordenes.map((orden) => (
            <OrdenCard key={orden.id} orden={orden} />
          ))}
        </div>
      )}
    </>
  );
}

export default function OrdenesPage() {
  return (
    <div className="container">
      <section className="page-hero">
        <h1 className="page-hero__title">Mis Pedidos</h1>
        <p className="page-hero__subtitle">Historial de todas tus compras</p>
      </section>

      <Suspense
        fallback={
          <div className="loading">
            <div className="loading__spinner" />
          </div>
        }
      >
        <OrdenesContent />
      </Suspense>
    </div>
  );
}
