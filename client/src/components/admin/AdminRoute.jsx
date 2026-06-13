import { Navigate } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user, isAdmin, loading, isFirebaseConfigured } = useAuth();

  if (!isFirebaseConfigured) {
    return (
      <div className="admin-page">
        <div className="admin-card admin-card--center">
          <h2>Firebase не налаштовано</h2>
          <p>Створи файл <code>client/.env</code> з ключами Firebase (див. <code>.env.example</code>)</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-card admin-card--center">
          <p>Завантаження...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="admin-page">
        <div className="admin-card admin-card--center">
          <h2>Доступ заборонено</h2>
          <p>Акаунт <strong>{user.email}</strong> не має прав адміністратора.</p>
        </div>
      </div>
    );
  }

  return children;
}
