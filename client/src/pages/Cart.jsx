import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Price from '../components/Price';

export default function Cart() {
  const { cart, updateQuantity, removeItem, totalPrice, getItemPrice } = useCart();

  if (!cart.length) {
    return (
      <main className="page-cart">
        <div className="container">
          <div className="empty-state bento-card">
            <span className="empty-state__icon">🛒</span>
            <h2>Кошик порожній</h2>
            <p>Додайте смачні бургери з нашого меню</p>
            <Link to="/menu" className="btn btn--primary">Перейти до меню</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-cart">
      <div className="container">
        <div className="page-header">
          <h1>Кошик</h1>
          <p>{cart.length} позицій у замовленні</p>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item bento-card">
                <img src={item.image} alt={item.name} className="cart-item__image" />
                <div className="cart-item__info">
                  <h3>{item.name}</h3>
                  {item.addons.length > 0 && (
                    <p className="cart-item__addons">
                      + {item.addons.map((a) => a.name).join(', ')}
                    </p>
                  )}
                  <Price amount={getItemPrice(item)} className="cart-item__price" />
                </div>
                <div className="cart-item__controls">
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button
                    className="cart-item__remove"
                    onClick={() => removeItem(item.id)}
                    aria-label="Видалити"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary bento-card">
            <h3>Підсумок</h3>
            <div className="cart-summary__row">
              <span>Товари</span>
              <Price amount={totalPrice} />
            </div>
            <div className="cart-summary__total">
              <span>До сплати</span>
              <Price amount={totalPrice} />
            </div>
            <Link to="/checkout" className="btn btn--primary btn--full">
              Перейти до оформлення
            </Link>
            <Link to="/menu" className="btn btn--outline btn--full">
              Продовжити покупки
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
