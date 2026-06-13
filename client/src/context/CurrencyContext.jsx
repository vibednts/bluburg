import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CURRENCIES,
  fetchExchangeRates,
  convertFromUah,
  formatCurrencyAmount,
} from '../utils/currency';

const CurrencyContext = createContext(null);
const STORAGE_KEY = 'bluburg-currency';

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'UAH';
    } catch {
      return 'UAH';
    }
  });
  const [rates, setRates] = useState({ UAH: 1 });
  const [rateDate, setRateDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, currency);
  }, [currency]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      const result = await fetchExchangeRates();

      if (cancelled) return;

      setRates(result.rates);
      setRateDate(result.date);
      setUsingFallback(result.source === 'fallback');
      setLoading(false);
    })();

    return () => { cancelled = true; };
  }, []);

  const formatPrice = useCallback(
    (uahAmount) => {
      const converted = convertFromUah(uahAmount, currency, rates);
      return formatCurrencyAmount(converted, currency);
    },
    [currency, rates]
  );

  const selected = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        rates,
        rateDate,
        loading,
        usingFallback,
        formatPrice,
        selected,
        currencies: CURRENCIES,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}
