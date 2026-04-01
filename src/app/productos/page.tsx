'use client';

import { useEffect, useState } from 'react';
import { Producto, Categoria } from '@/types';
import { catalogoService } from '@/lib/catalogo';
import { useCarritoStore } from '@/store/carrito';
import { ProductoGrid } from '@/components/producto/ProductoGrid';
import { Button } from '@/components/ui/Button';

export default function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<
    string | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);
  const { agregarProducto, initCarrito } = useCarritoStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productosData, categoriasData] = await Promise.all([
          catalogoService.getProductos(),
          catalogoService.getCategorias(),
        ]);
        setProductos(productosData);
        setCategorias(categoriasData);
      } catch (error) {
        console.error('Error cargando datos:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initCarrito();
    loadData();
  }, [initCarrito]);

  const productosFiltrados = categoriaSeleccionada
    ? productos.filter((p) => p.categoriaId === categoriaSeleccionada)
    : productos;

  const handleAgregarAlCarrito = async (producto: Producto) => {
    await agregarProducto(producto, 1);
  };

  return (
    <div className="container">
      <section className="page-hero">
        <h1 className="page-hero__title">Catálogo de Productos</h1>
        <p className="page-hero__subtitle">
          Explora nuestra colección completa
        </p>
      </section>

      <div
        style={{
          marginBottom: '2rem',
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap',
        }}
      >
        <Button
          variant={categoriaSeleccionada === null ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setCategoriaSeleccionada(null)}
        >
          Todos
        </Button>
        {categorias.map((cat) => (
          <Button
            key={cat.id}
            variant={categoriaSeleccionada === cat.id ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setCategoriaSeleccionada(cat.id)}
          >
            {cat.nombre}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="loading">
          <div className="loading__spinner" />
        </div>
      ) : (
        <ProductoGrid
          productos={productosFiltrados}
          onAgregarAlCarrito={handleAgregarAlCarrito}
        />
      )}
    </div>
  );
}
