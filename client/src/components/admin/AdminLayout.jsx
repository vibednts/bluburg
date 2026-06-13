import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const tabs = [
    { to: '/admin', label: 'Замовлення', end: true },
    { to: '/admin/menu', label: 'Меню' },
  ];

  return (
    <div className="admin-layout">
      <header className="admin-header">
        <div className="admin-header__inner">
          <div className="admin-header__brand">
            <Link to="/">← BLUburg</Link>
            <span className="admin-header__title">Адмін-панель</span>
          </div>
          <div className="admin-header__user">
            <span>{user?.email}</span>
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Вийти
            </button>
          </div>
        </div>
        <nav className="admin-tabs">
          {tabs.map((tab) => {
            const active = tab.end
              ? location.pathname === tab.to
              : location.pathname.startsWith(tab.to);
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`admin-tab ${active ? 'active' : ''}`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="admin-main">{children}</main>
    </div>
  );
}
