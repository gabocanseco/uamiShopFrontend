'use client';

import Link from 'next/link';
import { Orden, Money } from '@/types';
import { Card } from '@/components/ui/Card';

interface OrdenCardProps {
  orden: Orden;
}

const ESTADO_LABELS: Record<string, { label: string; color: string }> = {
  pendiente: { label: 'Pendiente', color: 'yellow' },
  confirmada: { label: 'Confirmada', color: 'blue' },
  pagada: { label: 'Pagada', color: 'green' },
  en_proceso: { label: 'En Proceso', color: 'blue' },
  enviada: { label: 'Enviada', color: 'purple' },
  entregada: { label: 'Entregada', color: 'green' },
  cancelada: { label: 'Cancelada', color: 'red' },
};

export function OrdenCard({ orden }: OrdenCardProps) {
  const total = orden.total as Money;
  const totalNumero =
    typeof total.cantidad === 'string'
      ? parseFloat(total.cantidad)
      : total.cantidad;
  const moneda = total.moneda || 'MXN';

  const estadoInfo = ESTADO_LABELS[orden.estado] || {
    label: orden.estado,
    color: 'gray',
  };

  const fecha = new Date(orden.fechaCreacion).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const itemCount = Array.isArray(orden.items) ? orden.items.length : 0;

  return (
    <Card className="orden-card">
      <div className="orden-card__header">
        <div>
          <span className="orden-card__number">#{orden.numeroOrden}</span>
          <span
            className={`orden-card__badge orden-card__badge--${estadoInfo.color}`}
          >
            {estadoInfo.label}
          </span>
        </div>
        <span className="orden-card__date">{fecha}</span>
      </div>

      <div className="orden-card__details">
        <div className="orden-card__info">
          <span className="orden-card__label">Items</span>
          <span className="orden-card__value">
            {itemCount} producto{itemCount !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="orden-card__info">
          <span className="orden-card__label">Total</span>
          <span className="orden-card__value orden-card__value--price">
            ${totalNumero.toFixed(2)} {moneda}
          </span>
        </div>
      </div>

      <Link href={`/ordenes/${orden.id}`} className="orden-card__link">
        Ver Detalles
      </Link>
    </Card>
  );
}
