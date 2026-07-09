interface ConvertOptions {
  amount: number;
  fromCurrency: string;
  rate: number;
  marginPercent?: number;
  roundTo?: number;
}

/**
 * Converts English digits to Persian digits.
 */
export function toPersianDigits(value: string | number): string {
  const numStr = String(value);
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return numStr.replace(/\d/g, (char) => persianDigits[parseInt(char, 10)]);
}

/**
 * Formats a numeric price into a localized Toman currency string with thousands separators.
 */
export function formatToman(amount: number): string {
  const roundedAmount = Math.round(amount);
  const formattedStr = new Intl.NumberFormat('en-US').format(roundedAmount);
  return `${toPersianDigits(formattedStr)} تومان`;
}

/**
 * Converts a foreign currency amount to Toman applying a margin and custom rounding threshold.
 */
export function convertToToman(opts: ConvertOptions): number {
  const { amount, rate, marginPercent = 0, roundTo } = opts;
  
  // Calculate base conversion
  let converted = amount * rate;
  
  // Apply margin adjustment if provided
  if (marginPercent !== 0) {
    converted = converted * (1 + marginPercent / 100);
  }
  
  // Apply specific rounding intervals (e.g., nearest 100,000)
  if (roundTo && roundTo > 0) {
    return Math.ceil(converted / roundTo) * roundTo;
  }
  
  return Math.round(converted);
}

/**
 * Standard utility to drop structured locale numbers for layout flexibility.
 */
export function toLocaleNumber(locale: 'en' | 'fa', n: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(n);
  return locale === 'fa' ? toPersianDigits(formatted) : formatted;
}
