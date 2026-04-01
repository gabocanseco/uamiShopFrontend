'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Producto } from '@/types';
import { catalogoService } from '@/lib/catalogo';
import { useCarritoStore } from '@/store/carrito';
import { ProductoGrid } from '@/components/producto/ProductoGrid';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { agregarProducto, initCarrito } = useCarritoStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await catalogoService.getProductosMasVendidos(8);
        setProductos(data);
      } catch (error) {
        console.error('Error cargando productos:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initCarrito();
    loadData();
  }, [initCarrito]);

  const handleAgregarAlCarrito = async (producto: Producto) => {
    await agregarProducto(producto, 1);
  };

  return (
    <div className="container">
      <section className="page-hero">
        <h1 className="page-hero__title">
          Descubre productos{' '}
          <span style={{ color: 'var(--accent)' }}>exclusivos</span>
        </h1>
        <p className="page-hero__subtitle">
          Los mejores productos selecionados para ti
        </p>
      </section>

      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Productos Destacados</h2>
          <Link href="/productos">
            <Button variant="outline" size="sm">
              Ver Todos
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="loading">
            <div className="loading__spinner" />
          </div>
        ) : productos.length > 0 ? (
          <ProductoGrid
            productos={productos}
            onAgregarAlCarrito={handleAgregarAlCarrito}
          />
        ) : (
          <div className="producto-grid__empty">
            <p>No hay productos disponibles en este momento.</p>
            <Link href="/productos">
              <Button variant="outline" className="mt-4">
                Explorar Catálogo
              </Button>
            </Link>
          </div>
        )}
      </section>

      <section
        className="section"
        style={{ textAlign: 'center', padding: '4rem 0' }}
      >
        <h2 className="section__title" style={{ marginBottom: '1rem' }}>
          ¿Listo para comprar?
        </h2>
        <p style={{ color: 'var(--foreground-muted)', marginBottom: '2rem' }}>
          Explora nuestro catálogo completo y encuentra lo que buscas
        </p>
        <Link href="/productos">
          <Button size="lg">Ver Catálogo Completo</Button>
        </Link>
      </section>
    </div>
  );
}
