export const CURRENCIES = [
  { code: 'UAH', name: 'Гривня', symbol: '₴', locale: 'uk-UA' },
  { code: 'USD', name: 'Долар', symbol: '$', locale: 'en-US' },
  { code: 'EUR', name: 'Євро', symbol: '€', locale: 'de-DE' },
  { code: 'GBP', name: 'Фунт', symbol: '£', locale: 'en-GB' },
  { code: 'PLN', name: 'Злотий', symbol: 'zł', locale: 'pl-PL' },
  { code: 'CHF', name: 'Франк', symbol: 'Fr', locale: 'de-CH' },
  { code: 'CZK', name: 'Корuna', symbol: 'Kč', locale: 'cs-CZ' },
];

export const FALLBACK_RATES = {
  UAH: 1,
  USD: 45.0,
  EUR: 52.25,
  GBP: 60.15,
  PLN: 12.25,
  CHF: 59.0,
  CZK: 2.233,
};

export function getPrivatBankDate(date = new Date()) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export function parseExchangeRates(data) {
  const rates = { UAH: 1 };

  for (const item of data.exchangeRate ?? []) {
    const { currency, saleRate, saleRateNB } = item;
    if (!currency || currency === 'UAH') continue;

    const rate = saleRate ?? saleRateNB;
    if (rate && rate > 0) rates[currency] = rate;
  }

  for (const { code } of CURRENCIES) {
    if (code !== 'UAH' && !rates[code] && FALLBACK_RATES[code]) {
      rates[code] = FALLBACK_RATES[code];
    }
  }

  return rates;
}

export async function fetchExchangeRates() {
  const date = getPrivatBankDate();
  const query = `date=${encodeURIComponent(date)}`;

  const sources = [
    `/api/exchange-rates?${query}`,
    `https://api.privatbank.ua/p24api/exchange_rates?${query}`,
  ];

  for (const url of sources) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;

      const data = await res.json();
      if (!data.exchangeRate?.length) continue;

      return {
        rates: parseExchangeRates(data),
        date: data.date || date,
        source: url.includes('privatbank') ? 'privatbank' : 'api',
      };
    } catch {
      /* try next source */
    }
  }

  return {
    rates: { ...FALLBACK_RATES },
    date,
    source: 'fallback',
  };
}

export function convertFromUah(uahAmount, currency, rates) {
  if (currency === 'UAH') return uahAmount;
  const rate = rates[currency];
  if (!rate) return uahAmount;
  return uahAmount / rate;
}

export function formatCurrencyAmount(amount, currencyCode) {
  const config = CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  if (currencyCode === 'UAH') {
    return `${Math.round(amount)} ${config.symbol}`;
  }

  const formatted = new Intl.NumberFormat(config.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  if (['USD', 'EUR', 'GBP'].includes(currencyCode)) {
    return `${config.symbol}${formatted}`;
  }

  return `${formatted} ${config.symbol}`;
}
