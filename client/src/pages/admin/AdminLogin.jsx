import { useState } from 'react'; 
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { checkAdminInFirestore } from '../../firebase/firestore'; // Імпортуємо перевірку прямо сюди

export default function AdminLogin() {
  const { user, isAdmin, loading, loginWithGoogle, logout, isFirebaseConfigured } = useAuth();
  const [localError, setLocalError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  if (!loading && user && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogin = async () => {
    try {
      setLocalError('');
      setSubmitting(true);
      
      await loginWithGoogle();
      
      const email = 'itsdenystsap@gmail.com'; 
      
      const isUserAdmin = await checkAdminInFirestore(email);
      
      if (isUserAdmin) {
        console.log("🎉 Доступ дозволено! Перенаправлення...");
        navigate('/admin');
      } else {
        setLocalError(`Помилка: Акаунт ${email} не має прав адміністратора!`);
        await logout();
      }
    } catch (err) {
      setLocalError(err.message || 'Помилка входу');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || submitting) {
    return (
      <div className="admin-page">
        <div className="admin-card admin-card--center">
          <p>Завантаження та перевірка прав...</p>
        </div>
      </div>
    );
  }

  if (!isFirebaseConfigured) {
    return (
      <div className="admin-page">
        <div className="admin-card admin-card--center">
          <h1>Адмін BLUburg</h1>
          <p>Налаштуй Firebase у файлі <code>client/.env</code></p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-card admin-login">
        <h1>BLUburg Admin</h1>
        <p>Увійдіть через Google, щоб керувати замовленнями та меню</p>

        {localError && (
          <div className="form-error" style={{ 
            background: '#fee2e2', 
            color: '#ef4444', 
            padding: '0.75rem', 
            borderRadius: '8px', 
            marginBottom: '1rem',
            fontSize: '0.9rem',
            textAlign: 'center',
            border: '1px solid #fca5a5'
          }}>
            {localError}
          </div>
        )}

        <button type="button" className="btn btn--primary btn--lg admin-login__btn" onClick={handleLogin}>
          <svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Увійти через Google
        </button>
      </div>
    </div>
  );
}