/**
 * TRADEXP FORMATTING UTILITIES (V6.0)
 * Reusable formatters for Indian financial numbers, currencies, dates and percentages.
 */

export function formatINR(val, options = {}) {
  const num = Number(val) || 0;
  const decimals = options.decimals !== undefined ? options.decimals : 0;
  const sign = options.showSign && num > 0 ? '+' : '';
  
  const formatted = num.toLocaleString('en-IN', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals
  });

  return `${sign}₹${formatted}`;
}

export function formatPercentage(val, decimals = 1) {
  const num = Number(val) || 0;
  return `${num.toFixed(decimals)}%`;
}

export function formatXP(val) {
  const num = Number(val) || 0;
  return `${num.toLocaleString('en-IN')} XP`;
}

export function formatStreak(days) {
  const num = Number(days) || 0;
  return `${num} Day${num === 1 ? '' : 's'}`;
}

if (typeof window !== 'undefined') {
  window.TradeXPFormatters = { formatINR, formatPercentage, formatXP, formatStreak };
}

