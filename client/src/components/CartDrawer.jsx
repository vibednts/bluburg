import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Price from './Price';

export default function CartDrawer() {
  const {
    cart,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    totalPrice,
    getItemPrice,
  } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDrawerOpen) return;

    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const goToCart = () => {
    closeDrawer();
    navigate('/cart');
  };

  return (
    <div className="cart-drawer">
      <div className="cart-drawer__overlay" onClick={closeDrawer} />

      <aside className="cart-drawer__panel" role="dialog" aria-label="Кошик">
        <div className="cart-drawer__header">
          <h2>Кошик</h2>
          <button className="cart-drawer__close" onClick={closeDrawer} aria-label="Закрити">
            ×
          </button>
        </div>

        {!cart.length ? (
          <div className="cart-drawer__empty">
            <span>🛒</span>
            <p>Кошик порожній</p>
            <Link to="/menu" className="btn btn--primary" onClick={closeDrawer}>
              Перейти до меню
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {cart.map((item) => (
                <div key={item.id} className="cart-drawer__item">
                  <img src={item.image} alt={item.name} className="cart-drawer__item-img" />
                  <div className="cart-drawer__item-info">
                    <strong>{item.name}</strong>
                    {item.addons.length > 0 && (
                      <small>+ {item.addons.map((a) => a.name).join(', ')}</small>
                    )}
                    <Price amount={getItemPrice(item)} className="cart-drawer__item-price" />
                  </div>
                  <div className="cart-drawer__item-actions">
                    <div className="quantity-control quantity-control--sm">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button
                      className="cart-drawer__remove"
                      onClick={() => removeItem(item.id)}
                      aria-label="Видалити"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer__footer">
              <div className="cart-drawer__total">
                <span>Разом</span>
                <strong><Price amount={totalPrice} /></strong>
              </div>
              <button className="btn btn--primary btn--full" onClick={goToCart}>
                Перейти до замовлення
              </button>
              <button className="btn btn--outline btn--full" onClick={closeDrawer}>
                Продовжити покупки
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
