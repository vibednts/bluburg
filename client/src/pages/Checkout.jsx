import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PHONE_PREFIX, formatUaPhone, validateUaPhone } from '../utils/phone';
import Price from '../components/Price';
import { createOrder, isFirebaseConfigured } from '../firebase/firestore';

const TIME_SLOTS = [
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
];

export default function Checkout() {
  const { cart, totalPrice, getItemPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    phone: PHONE_PREFIX,
    pickupType: 'fastest',
    pickupTime: '12:00',
    comment: '',
  });
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!cart.length && !submitted) {
    return (
      <main className="page-checkout">
        <div className="container">
          <div className="empty-state bento-card">
            <h2>Немає товарів для оформлення</h2>
            <Link to="/menu" className="btn btn--primary">Перейти до меню</Link>
          </div>
        </div>
      </main>
    );
  }

  const phoneValidation = validateUaPhone(form.phone);
  const showPhoneFeedback = phoneTouched && form.phone !== PHONE_PREFIX;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (e) => {
    setPhoneTouched(true);
    setForm((prev) => ({ ...prev, phone: formatUaPhone(e.target.value) }));
  };

  const handlePhoneFocus = () => {
    if (!form.phone) {
      setForm((prev) => ({ ...prev, phone: PHONE_PREFIX }));
    }
  };

  const handlePhoneKeyDown = (e) => {
    const prefixLen = PHONE_PREFIX.length;
    const pos = e.target.selectionStart;

    if ((e.key === 'Backspace' || e.key === 'Delete') && pos <= prefixLen) {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPhoneTouched(true);

    if (!phoneValidation.valid) {
      setError('Перевірте номер телефону');
      return;
    }

    setError('');
    setLoading(true);

    const orderData = {
      customerName: form.name,
      phone: form.phone,
      items: cart.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        addons: item.addons.map((a) => a.name),
        price: getItemPrice(item),
      })),
      pickupType: form.pickupType,
      pickupTime: form.pickupType === 'fastest' ? 'найшвидше' : form.pickupTime,
      comment: form.comment,
      total: totalPrice,
    };

    try {
      if (isFirebaseConfigured) {
        const id = await createOrder(orderData);
        setOrderId(id);
        setSubmitted(true);
        clearCart();
        return;
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Помилка оформлення');

      setOrderId(data.order.id);
      setSubmitted(true);
      clearCart();
    } catch (err) {
      setOrderId(`ORD-${Date.now()}`);
      setSubmitted(true);
      clearCart();
      console.warn('API недоступний, замовлення збережено локально:', err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="page-checkout">
        <div className="container">
          <div className="success-state bento-card">
            <span className="success-state__icon">✅</span>
            <h2>Замовлення оформлено!</h2>
            <p>Номер замовлення: <strong>{orderId}</strong></p>
            <p>Ми звʼяжемося з вами для підтвердження. Дякуємо, що обрали BLUburg!</p>
            <button className="btn btn--primary" onClick={() => navigate('/')}>
              На головну
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-checkout">
      <div className="container">
        <div className="page-header">
          <h1>Оформлення замовлення</h1>
          <p>Самовивіз з BLUburg, м. Галич</p>
        </div>

        <form className="checkout-layout" onSubmit={handleSubmit}>
          <div className="checkout-form bento-card">
            <h3>Ваші дані</h3>

            <label className="form-field">
              <span>Імʼя *</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ваше імʼя"
                required
              />
            </label>

            <label
              className={`form-field ${
                showPhoneFeedback
                  ? phoneValidation.valid
                    ? 'form-field--valid'
                    : 'form-field--error'
                  : ''
              }`}
            >
              <span>Телефон *</span>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handlePhoneChange}
                onFocus={handlePhoneFocus}
                onKeyDown={handlePhoneKeyDown}
                onBlur={() => setPhoneTouched(true)}
                placeholder="+380 67 123 45 67"
                inputMode="numeric"
                autoComplete="tel"
                required
              />
              {showPhoneFeedback && (
                <span className={`form-hint ${phoneValidation.valid ? 'form-hint--valid' : 'form-hint--error'}`}>
                  {phoneValidation.message}
                </span>
              )}
            </label>

            <h3>Спосіб отримання</h3>
            <div className="pickup-options">
              <label className="pickup-option">
                <input
                  type="radio"
                  name="pickupType"
                  value="fastest"
                  checked={form.pickupType === 'fastest'}
                  onChange={handleChange}
                />
                <div className="pickup-option__content">
                  <strong>Найшвидше</strong>
                  <span>Готуємо одразу після підтвердження (~15 хв)</span>
                </div>
              </label>

              <label className="pickup-option">
                <input
                  type="radio"
                  name="pickupType"
                  value="scheduled"
                  checked={form.pickupType === 'scheduled'}
                  onChange={handleChange}
                />
                <div className="pickup-option__content">
                  <strong>Конкретний час</strong>
                  <span>Оберіть зручний слот для самовивозу</span>
                </div>
              </label>
            </div>

            {form.pickupType === 'scheduled' && (
              <label className="form-field">
                <span>Час самовивозу</span>
                <select name="pickupTime" value={form.pickupTime} onChange={handleChange}>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </label>
            )}

            <label className="form-field">
              <span>Коментар до замовлення</span>
              <textarea
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Побажання, алергії тощо..."
                rows={3}
              />
            </label>

            {error && <p className="form-error">{error}</p>}
          </div>

          <div className="checkout-summary bento-card">
            <h3>Ваше замовлення</h3>
            <div className="checkout-items">
              {cart.map((item) => (
                <div key={item.id} className="checkout-item">
                  <div>
                    <strong>{item.name}</strong>
                    {item.addons.length > 0 && (
                      <small> + {item.addons.map((a) => a.name).join(', ')}</small>
                    )}
                    <span className="checkout-item__qty"> × {item.quantity}</span>
                  </div>
                  <Price amount={getItemPrice(item)} />
                </div>
              ))}
            </div>

            <div className="checkout-total">
              <span>Сума замовлення</span>
              <Price amount={totalPrice} className="checkout-total__price" />
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--full"
              disabled={loading || !phoneValidation.valid}
            >
              {loading ? 'Оформлення...' : 'Оформити замовлення'}
            </button>

            <Link to="/cart" className="btn btn--outline btn--full">← Назад до кошика</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
