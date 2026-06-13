import { useState, useRef, useEffect } from 'react';
import { useCurrency } from '../context/CurrencyContext';

export default function CurrencySelector() {
  const { currency, setCurrency, currencies, selected, rateDate, loading, usingFallback } = useCurrency();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="currency-selector" ref={ref}>
      <button
        type="button"
        className="currency-selector__trigger"
        onClick={() => setOpen(!open)}
        aria-label="Обрати валюту"
        title={rateDate ? `Курс ПриватБанку на ${rateDate}` : 'Курс валют'}
      >
        <span className="currency-selector__symbol">{selected.symbol}</span>
        <span className="currency-selector__code">{currency}</span>
        <svg className={`currency-selector__chevron ${open ? 'open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="currency-selector__dropdown bento-card">
          <div className="currency-selector__header">
            <span>Валюта</span>
            {loading ? (
              <small>Завантаження...</small>
            ) : usingFallback ? (
              <small>Орієнтовний курс</small>
            ) : rateDate ? (
              <small>Курс на {rateDate}</small>
            ) : null}
          </div>
          <ul className="currency-selector__list">
            {currencies.map((item) => (
              <li key={item.code}>
                <button
                  type="button"
                  className={`currency-selector__option ${currency === item.code ? 'active' : ''}`}
                  onClick={() => {
                    setCurrency(item.code);
                    setOpen(false);
                  }}
                >
                  <span className="currency-selector__option-symbol">{item.symbol}</span>
                  <span className="currency-selector__option-info">
                    <strong>{item.code}</strong>
                    <small>{item.name}</small>
                  </span>
                  {currency === item.code && <span className="currency-selector__check">✓</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
