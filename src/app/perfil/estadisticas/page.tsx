'use client';

import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  estadisticasApi,
  type EstadisticasResumen,
  type VentaPorPeriodo,
  type OrdenPorEstado,
  type ProductoTop,
  type EstadisticasClientes,
  type EstadisticasCarrito,
  formatCurrency,
  formatNumber,
} from '@/lib/estadisticas';

const COLORS = [
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
];

type Periodo = 'dia' | 'semana' | 'mes';

export default function EstadisticasPage() {
  const [resumen, setResumen] = useState<EstadisticasResumen | null>(null);
  const [ventas, setVentas] = useState<VentaPorPeriodo[]>([]);
  const [ordenesPorEstado, setOrdenesPorEstado] = useState<OrdenPorEstado[]>(
    [],
  );
  const [productosTop, setProductosTop] = useState<ProductoTop[]>([]);
  const [clientes, setClientes] = useState<EstadisticasClientes | null>(null);
  const [carritoStats, setCarritoStats] = useState<EstadisticasCarrito | null>(null);
  const [periodo, setPeriodo] = useState<Periodo>('dia');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [
          resumenData,
          ventasData,
          ordenesData,
          productosData,
          clientesData,
          carritoData,
        ] = await Promise.all([
          estadisticasApi.obtenerResumen(),
          estadisticasApi.obtenerVentasPorPeriodo(periodo),
          estadisticasApi.obtenerOrdenesPorEstado(),
          estadisticasApi.obtenerProductosTop(5),
          estadisticasApi.obtenerEstadisticasClientes(),
          estadisticasApi.obtenerVecesAgregadoAlCarrito(),
        ]);
        setResumen(resumenData);
        setVentas(ventasData);
        setOrdenesPorEstado(ordenesData);
        setProductosTop(productosData);
        setClientes(clientesData);
        setCarritoStats(carritoData);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [periodo]);

  if (loading) {
    return (
      <div className="stats-loading">
        <div className="stats-loading-spinner"></div>
        <p>Cargando estadísticas...</p>
      </div>
    );
  }

  return (
    <div className="stats-page">
      <div className="stats-header">
        <h1>Panel de Estadísticas</h1>
        <p>Resumen de tu negocio</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-card--primary">
          <div className="stat-card__icon">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Ventas Totales</span>
            <span className="stat-card__value">
              {formatCurrency(resumen?.totalVentas || 0)}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--secondary">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Total Órdenes</span>
            <span className="stat-card__value">
              {formatNumber(resumen?.totalOrdenes || 0)}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon stat-card__icon--info">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14"></path>
              <path d="M12 5v14"></path>
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Veces agregado al carrito</span>
            <span className="stat-card__value">
              {formatNumber(carritoStats?.vecesAgregadoAlCarrito || 0)}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--success">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Completadas</span>
            <span className="stat-card__value">
              {formatNumber(resumen?.ordenesCompletadas || 0)}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--warning">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Pendientes</span>
            <span className="stat-card__value">
              {formatNumber(resumen?.ordenesPendientes || 0)}
            </span>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stats-section__header">
          <h2>Ventas por Período</h2>
          <div className="stats-period-selector">
            {(['dia', 'semana', 'mes'] as Periodo[]).map((p) => (
              <button
                key={p}
                className={`stats-period-btn ${periodo === p ? 'stats-period-btn--active' : ''}`}
                onClick={() => setPeriodo(p)}
              >
                {p === 'dia'
                  ? '30 Días'
                  : p === 'semana'
                    ? '12 Semanas'
                    : '12 Meses'}
              </button>
            ))}
          </div>
        </div>
        <div className="stats-chart">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ventas}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="fecha" stroke="#94a3b8" fontSize={12} />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickFormatter={(v) => formatCurrency(v)}
              />
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#f1f5f9' }}
                formatter={(value) => [formatCurrency(Number(value)), 'Ventas']}
              />
              <Bar dataKey="total" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="stats-row">
        <div className="stats-section stats-section--half">
          <h2>Órdenes por Estado</h2>
          <div className="stats-chart stats-chart--pie">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={ordenesPorEstado}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="cantidad"
                  nameKey="estado"
                  label={({ name, percent }) =>
                    `${name || ''} ${((percent || 0) * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {ordenesPorEstado.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="stats-section stats-section--half">
          <h2>Clientes</h2>
          <div className="stats-clients">
            <div className="stats-client-stat">
              <span className="stats-client-stat__label">Total Clientes</span>
              <span className="stats-client-stat__value">
                {formatNumber(clientes?.totalClientes || 0)}
              </span>
            </div>
            <div className="stats-client-stat stats-client-stat--success">
              <span className="stats-client-stat__label">Nuevos</span>
              <span className="stats-client-stat__value">
                {formatNumber(clientes?.clientesNuevos || 0)}
              </span>
            </div>
            <div className="stats-client-stat stats-client-stat--info">
              <span className="stats-client-stat__label">Recurrentes</span>
              <span className="stats-client-stat__value">
                {formatNumber(clientes?.clientesRecurrentes || 0)}
              </span>
            </div>
            {clientes && clientes.totalClientes > 0 && (
              <div className="stats-client-bar">
                <div
                  className="stats-client-bar__recurrent"
                  style={{
                    width: `${(clientes.clientesRecurrentes / clientes.totalClientes) * 100}%`,
                  }}
                ></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h2>Productos Más Vendidos</h2>
        <div className="stats-products">
          <table className="stats-products-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Unidades</th>
                <th>Ingresos</th>
              </tr>
            </thead>
            <tbody>
              {productosTop.map((producto, index) => (
                <tr key={producto.productoId}>
                  <td>
                    <div className="stats-product-name">
                      <span className="stats-product-rank">#{index + 1}</span>
                      {producto.nombre}
                    </div>
                  </td>
                  <td>{formatNumber(producto.cantidadVendida)}</td>
                  <td className="stats-product-income">
                    {formatCurrency(producto.ingresos)}
                  </td>
                </tr>
              ))}
              {productosTop.length === 0 && (
                <tr>
                  <td colSpan={3} className="stats-products-empty">
                    No hay datos disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
