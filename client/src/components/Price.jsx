import { useCurrency } from '../context/CurrencyContext';

export default function Price({ amount, className = '' }) {
  const { formatPrice } = useCurrency();
  return <span className={className || undefined}>{formatPrice(amount)}</span>;
}
