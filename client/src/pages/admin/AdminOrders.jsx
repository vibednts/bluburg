import { useEffect, useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { fetchOrders, updateOrderStatus } from '../../firebase/firestore';

const STATUSES = [
  { value: 'pending', label: 'Нове', color: '#f59e0b' },
  { value: 'preparing', label: 'Готується', color: '#3b82f6' },
  { value: 'ready', label: 'Готове', color: '#22c55e' },
  { value: 'completed', label: 'Видане', color: '#64748b' },
  { value: 'cancelled', label: 'Скасоване', color: '#ef4444' },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      setOrders(await fetchOrders());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    await updateOrderStatus(id, status);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <AdminLayout>
      <div className="admin-section">
        <div className="admin-section__header">
          <h2>Замовлення</h2>
          <button type="button" className="btn btn--outline btn--sm" onClick={load}>
            Оновити
          </button>
        </div>

        {loading ? (
          <p>Завантаження...</p>
        ) : !orders.length ? (
          <div className="admin-card admin-card--center">
            <p>Замовлень ще немає</p>
          </div>
        ) : (
          <div className="admin-orders">
            {orders.map((order) => {
              const statusInfo = STATUSES.find((s) => s.value === order.status) || STATUSES[0];
              return (
                <div key={order.id} className="admin-card admin-order">
                  <div className="admin-order__header">
                    <div>
                      <strong>#{order.id.slice(-6).toUpperCase()}</strong>
                      <span className="admin-order__date">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString('uk-UA')
                          : '—'}
                      </span>
                    </div>
                    <span className="admin-order__status" style={{ background: statusInfo.color + '20', color: statusInfo.color }}>
                      {statusInfo.label}
                    </span>
                  </div>

                  <div className="admin-order__customer">
                    <p><strong>{order.customerName}</strong> · {order.phone}</p>
                    <p>
                      Самовивіз: {order.pickupTime || order.pickupType}
                      {order.comment && <> · «{order.comment}»</>}
                    </p>
                  </div>

                  <ul className="admin-order__items">
                    {order.items?.map((item, i) => (
                      <li key={i}>
                        {item.name} × {item.quantity}
                        {item.addons?.length > 0 && ` (+ ${item.addons.join(', ')})`}
                        — {item.price} ₴
                      </li>
                    ))}
                  </ul>

                  <div className="admin-order__footer">
                    <strong>{order.total} ₴</strong>
                    <div className="admin-order__actions">
                      {STATUSES.map((s) => (
                        <button
                          key={s.value}
                          type="button"
                          className={`admin-status-btn ${order.status === s.value ? 'active' : ''}`}
                          onClick={() => handleStatus(order.id, s.value)}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
