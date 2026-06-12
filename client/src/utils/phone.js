export const PHONE_PREFIX = '+380 ';

const UA_OPERATORS = [
  '39', '50', '63', '66', '67', '68', '73',
  '91', '92', '93', '94', '95', '96', '97', '98', '99',
];

export function formatUaPhone(raw) {
  let digits = raw.replace(/\D/g, '');

  if (digits.startsWith('380')) digits = digits.slice(3);
  else if (digits.startsWith('80')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = digits.slice(1);

  digits = digits.slice(0, 9);

  if (!digits) return PHONE_PREFIX;

  let result = PHONE_PREFIX + digits.slice(0, 2);
  if (digits.length > 2) result += ' ' + digits.slice(2, 5);
  if (digits.length > 5) result += ' ' + digits.slice(5, 7);
  if (digits.length > 7) result += ' ' + digits.slice(7, 9);

  return result;
}

export function getPhoneDigits(value) {
  let digits = value.replace(/\D/g, '');

  if (digits.startsWith('380')) return digits.slice(0, 12);
  if (digits.startsWith('80')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = digits.slice(1);

  return ('380' + digits).slice(0, 12);
}

export function validateUaPhone(value) {
  const digits = getPhoneDigits(value);

  if (digits.length <= 3) {
    return { valid: false, message: 'Введіть номер після +380' };
  }

  if (digits.length < 12) {
    return { valid: false, message: `Залишилось ${12 - digits.length} цифр` };
  }

  const operator = digits.slice(3, 5);
  if (!UA_OPERATORS.includes(operator)) {
    return { valid: false, message: 'Невірний код оператора' };
  }

  return { valid: true, message: 'Номер коректний' };
}
