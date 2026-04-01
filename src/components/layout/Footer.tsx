import Link from 'next/link';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <Link href="/" className="footer__logo">
            UAMI<span className="footer__logo-accent">Shop</span>
          </Link>
          <p className="footer__tagline">
            Tu tienda de confianza para los mejores productos.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__column">
            <h4 className="footer__title">Tienda</h4>
            <Link href="/productos" className="footer__link">
              Productos
            </Link>
            <Link href="/categorias" className="footer__link">
              Categorías
            </Link>
          </div>

          <div className="footer__column">
            <h4 className="footer__title">Mi Cuenta</h4>
            <Link href="/ordenes" className="footer__link">
              Mis Pedidos
            </Link>
            <Link href="/carrito" className="footer__link">
              Carrito
            </Link>
          </div>

          <div className="footer__column">
            <h4 className="footer__title">Contacto</h4>
            <a href="mailto:hola@uamishop.com" className="footer__link">
              hola@uamishop.com
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} UAMI Shop. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
