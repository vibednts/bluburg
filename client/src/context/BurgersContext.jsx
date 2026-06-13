import { createContext, useContext, useState, useEffect } from 'react';
import { burgers as staticBurgers } from '../data/burgers';
import { fetchBurgersFromFirestore, isFirebaseConfigured } from '../firebase/firestore';

const BurgersContext = createContext(null);

export function BurgersProvider({ children }) {
  const [burgers, setBurgers] = useState(staticBurgers);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  const reload = async () => {
    if (!isFirebaseConfigured) {
      setBurgers(staticBurgers);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const data = await fetchBurgersFromFirestore();
      setBurgers(data?.length ? data : staticBurgers);
    } catch {
      setBurgers(staticBurgers);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
  }, []);

  return (
    <BurgersContext.Provider value={{ burgers, loading, reload }}>
      {children}
    </BurgersContext.Provider>
  );
}

export function useBurgers() {
  const ctx = useContext(BurgersContext);
  if (!ctx) throw new Error('useBurgers must be used within BurgersProvider');
  return ctx;
}
