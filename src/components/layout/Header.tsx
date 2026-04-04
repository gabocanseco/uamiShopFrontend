'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCarritoStore } from '@/store/carrito';

export function Header() {
  const { carrito } = useCarritoStore();
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const items =
      carrito?.items?.reduce((sum, item) => sum + item.cantidad, 0) || 0;
    setTotalItems(items);
  }, [carrito?.items]);

  return (
    <header className="header">
      <div className="header__container">
        <Link href="/" className="header__logo">
          UAMI<span className="header__logo-accent">Shop</span>
        </Link>

        <nav className="header__nav">
          <Link href="/productos" className="header__link">
            Tienda
          </Link>
          <Link href="/ordenes" className="header__link">
            Mis Pedidos
          </Link>
          <Link href="/perfil/estadisticas" className="header__link">
            Estadísticas
          </Link>
        </nav>

        <Link href="/carrito" className="header__cart">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {totalItems > 0 && (
            <span className="header__cart-badge">{totalItems}</span>
          )}
        </Link>
      </div>
    </header>
  );
}
