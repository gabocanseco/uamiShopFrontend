'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCarritoStore } from '@/store/carrito';
import { ordenesService } from '@/lib/ordenes';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function CheckoutPage() {
  const router = useRouter();
  const { carrito, initCarrito, completarCheckout, vaciarCarrito, iniciarCheckout } =
    useCarritoStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nombreDestinatario: '',
    telefono: '',
    calle: '',
    numeroExterior: '',
    numeroInterior: '',
    colonia: '',
    ciudad: '',
    estado: '',
    codigoPostal: '',
    pais: 'México',
    instrucciones: '',
    metodoPago: 'tarjeta',
  });

  useEffect(() => {
    const manageCarrito = async () => {
      if (!carrito) {
        await initCarrito();
        return;
      }

      const items = Array.isArray(carrito.items) ? carrito.items : [];

      if (items.length === 0) {
        setError('Tu carrito está vacío. Agrega productos para continuar.');
        router.push('/carrito');
        return;
      }

      if (carrito.estado === 'completado' || carrito.estado === 'abandonado') {
        setError('Carrito no válido. Se creará uno nuevo.');
        await initCarrito();
        router.push('/carrito');
        return;
      }

      if (carrito.estado === 'activo') {
        try {
          await iniciarCheckout();
        } catch (err) {
          console.error('Error al iniciar checkout desde la página de checkout:', err);
          setError('No fue posible iniciar el checkout con este carrito.');
        }
      }

      // Si ya está en checkout o EN_CHECKOUT no hacemos nada.
    };
    manageCarrito();
  }, [carrito, initCarrito, iniciarCheckout, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!carrito) return;

    setIsLoading(true);
    setError(null);

    try {
      const items = Array.isArray(carrito.items) ? carrito.items : [];
      const subtotal = items.reduce((sum, item) => {
        const precio = item.precioUnitario as {
          cantidad: number | string;
          moneda: string;
        };
        const precioNum =
          typeof precio.cantidad === 'string'
            ? parseFloat(precio.cantidad)
            : precio.cantidad;
        return sum + precioNum * item.cantidad;
      }, 0);

      await ordenesService.crearDesdeCarrito(carrito.id, {
        direccionEnvio: {
          nombreDestinatario: formData.nombreDestinatario,
          telefono: formData.telefono,
          instrucciones: formData.instrucciones,
          calle: formData.calle,
          numeroExterior: formData.numeroExterior,
          numeroInterior: formData.numeroInterior,
          colonia: formData.colonia,
          ciudad: formData.ciudad,
          estado: formData.estado,
          codigoPostal: formData.codigoPostal,
          pais: formData.pais,
        },
        resumenPago: {
          metodoPago: formData.metodoPago,
          subtotal: { cantidad: subtotal, moneda: 'MXN' },
          descuento: { cantidad: 0, moneda: 'MXN' },
          costoEnvio: { cantidad: 0, moneda: 'MXN' },
          total: { cantidad: subtotal, moneda: 'MXN' },
        },
      });

      await completarCheckout();
      await vaciarCarrito();

      router.push('/ordenes?success=true');
    } catch (err) {
      setError('Error al procesar el pedido. Intenta de nuevo.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!carrito || !Array.isArray(carrito.items) || carrito.items.length === 0) {
    return (
      <div
        className="container"
        style={{ textAlign: 'center', padding: '4rem 0' }}
      >
        <h1>Tu carrito está vacío</h1>
        <p style={{ color: 'var(--foreground-muted)', margin: '1rem 0 2rem' }}>
          Agrega productos antes de proceder al checkout
        </p>
        <Link href="/productos">
          <Button>Ver Catálogo</Button>
        </Link>
      </div>
    );
  }

  const items = carrito.items;
  const subtotal = items.reduce((sum, item) => {
    const precio = item.precioUnitario as {
      cantidad: number | string;
      moneda: string;
    };
    const precioNum =
      typeof precio.cantidad === 'string'
        ? parseFloat(precio.cantidad)
        : precio.cantidad;
    return sum + precioNum * item.cantidad;
  }, 0);

  return (
    <div className="container">
      <section className="page-hero">
        <h1 className="page-hero__title">Checkout</h1>
        <p className="page-hero__subtitle">Completa los datos para tu pedido</p>
      </section>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '3rem',
          alignItems: 'start',
        }}
      >
        <form onSubmit={handleSubmit}>
          <div
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <h2
              style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                marginBottom: '1.5rem',
              }}
            >
              Dirección de Envío
            </h2>

            {error && (
              <div
                style={{
                  background: '#fee2e2',
                  color: 'var(--error)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1rem',
                }}
              >
                {error}
              </div>
            )}

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
              }}
            >
              <div style={{ gridColumn: '1 / -1' }}>
                <Input
                  label="Nombre del Destinatario"
                  name="nombreDestinatario"
                  value={formData.nombreDestinatario}
                  onChange={handleInputChange}
                  required
                  placeholder="Juan Pérez"
                />
              </div>

              <Input
                label="Teléfono"
                name="telefono"
                value={formData.telefono}
                onChange={handleInputChange}
                required
                placeholder="55 1234 5678"
              />

              <Input
                label="Calle"
                name="calle"
                value={formData.calle}
                onChange={handleInputChange}
                required
                placeholder="Av. Principal"
              />

              <Input
                label="Número Exterior"
                name="numeroExterior"
                value={formData.numeroExterior}
                onChange={handleInputChange}
                required
                placeholder="123"
              />

              <Input
                label="Número Interior"
                name="numeroInterior"
                value={formData.numeroInterior}
                onChange={handleInputChange}
                placeholder="Apt. 1"
              />

              <Input
                label="Colonia"
                name="colonia"
                value={formData.colonia}
                onChange={handleInputChange}
                required
                placeholder="Centro"
              />

              <Input
                label="Ciudad"
                name="ciudad"
                value={formData.ciudad}
                onChange={handleInputChange}
                required
                placeholder="Ciudad de México"
              />

              <Input
                label="Estado"
                name="estado"
                value={formData.estado}
                onChange={handleInputChange}
                required
                placeholder="CDMX"
              />

              <Input
                label="Código Postal"
                name="codigoPostal"
                value={formData.codigoPostal}
                onChange={handleInputChange}
                required
                placeholder="01000"
              />

              <Input
                label="País"
                name="pais"
                value={formData.pais}
                onChange={handleInputChange}
                required
              />

              <div style={{ gridColumn: '1 / -1' }}>
                <Input
                  label="Instrucciones de entrega"
                  name="instrucciones"
                  value={formData.instrucciones}
                  onChange={handleInputChange}
                  required
                  placeholder="Dejar en la puerta, tocar timbre, etc."
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            isLoading={isLoading}
            style={{ width: '100%' }}
          >
            Realizar Pedido
          </Button>
        </form>

        <div
          style={{
            position: 'sticky',
            top: 'calc(var(--header-height) + 2rem)',
          }}
        >
          <div className="resumen-carrito">
            <h3 className="resumen-carrito__title">Resumen del Pedido</h3>

            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                  fontSize: '0.875rem',
                }}
              >
                <span style={{ color: 'var(--foreground-muted)' }}>
                  {item.productoRef.nombreProducto} x{item.cantidad}
                </span>
                <span>
                  $
                  {(
                    (typeof item.precioUnitario.cantidad === 'string'
                      ? parseFloat(item.precioUnitario.cantidad)
                      : item.precioUnitario.cantidad) * item.cantidad
                  ).toFixed(2)}
                </span>
              </div>
            ))}

            <div className="resumen-carrito__divider" />

            <div className="resumen-carrito__row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)} MXN</span>
            </div>

            <div className="resumen-carrito__row">
              <span>Envío</span>
              <span>Gratis</span>
            </div>

            <div className="resumen-carrito__divider" />

            <div className="resumen-carrito__row resumen-carrito__row--total">
              <span>Total</span>
              <span>${subtotal.toFixed(2)} MXN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
