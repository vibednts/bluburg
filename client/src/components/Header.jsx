import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CurrencySelector from './CurrencySelector';

export default function Header() {
  const { totalItems, openDrawer } = useCart();

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          <span className="header__logo-blu">BLU</span>
          <span className="header__logo-burg">burg</span>
        </Link>

        <nav className="header__nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Головна
          </NavLink>
          <NavLink to="/menu" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Меню
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Про нас
          </NavLink>
          <NavLink to="/contacts" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Контакти
          </NavLink>
        </nav>

        <div className="header__actions">
          <CurrencySelector />
          <button type="button" className="header__cart" onClick={openDrawer} aria-label="Відкрити кошик">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {totalItems > 0 && <span className="header__cart-badge">{totalItems}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
