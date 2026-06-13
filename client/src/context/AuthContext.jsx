import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, isAdminEmail, isFirebaseConfigured } from '../firebase/config';
import { checkAdminInFirestore } from '../firebase/firestore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth || !isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser?.email) {
        const envAdmin = isAdminEmail(firebaseUser.email);
        const firestoreAdmin = await checkAdminInFirestore(firebaseUser.email);
        setIsAdmin(envAdmin || firestoreAdmin);
      } else {
        setIsAdmin(false);
      }

      setLoading(false);
    });

    return unsub;
  }, []);

  const loginWithGoogle = async () => {
    if (!auth) throw new Error('Firebase Auth не налаштовано');
    await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, loginWithGoogle, logout, isFirebaseConfigured }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
