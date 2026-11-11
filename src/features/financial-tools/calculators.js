/**
 * TRADEXP FINANCIAL CALCULATORS ENGINE (V6.0)
 * Mathematical engines for SIP, Lumpsum, SWP, Risk-Reward, and Compounding.
 */

export function calculateSIP(monthlyInvestment, expectedReturnRate, timePeriodYears) {
  const p = Number(monthlyInvestment) || 0;
  const i = (Number(expectedReturnRate) || 0) / 12 / 100;
  const n = (Number(timePeriodYears) || 0) * 12;

  if (p <= 0 || n <= 0) return { invested: 0, estimatedReturns: 0, totalValue: 0 };
  if (i === 0) return { invested: p * n, estimatedReturns: 0, totalValue: p * n };

  // Future Value of SIP: P * [((1 + i)^n - 1) / i] * (1 + i)
  const totalValue = Math.round(p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i));
  const invested = p * n;
  const estimatedReturns = Math.max(0, totalValue - invested);

  return { invested, estimatedReturns, totalValue };
}

export function calculateLumpsum(principal, annualRate, timeYears) {
  const p = Number(principal) || 0;
  const r = (Number(annualRate) || 0) / 100;
  const t = Number(timeYears) || 0;

  if (p <= 0 || t <= 0) return { invested: 0, estimatedReturns: 0, totalValue: 0 };

  const totalValue = Math.round(p * Math.pow(1 + r, t));
  const invested = p;
  const estimatedReturns = Math.max(0, totalValue - invested);

  return { invested, estimatedReturns, totalValue };
}

export function calculateSWP(totalInvestment, monthlyWithdrawal, annualRate, timeYears) {
  let balance = Number(totalInvestment) || 0;
  const withdrawal = Number(monthlyWithdrawal) || 0;
  const monthlyRate = (Number(annualRate) || 0) / 12 / 100;
  const totalMonths = (Number(timeYears) || 0) * 12;

  let totalWithdrawn = 0;
  for (let m = 0; m < totalMonths; m++) {
    if (balance <= 0) break;
    balance = balance * (1 + monthlyRate) - withdrawal;
    totalWithdrawn += withdrawal;
  }

  return {
    initialInvestment: Number(totalInvestment) || 0,
    totalWithdrawn,
    finalBalance: Math.max(0, Math.round(balance))
  };
}

export function calculateRiskReward(entryPrice, targetPrice, stopLossPrice) {
  const entry = Number(entryPrice) || 0;
  const target = Number(targetPrice) || 0;
  const sl = Number(stopLossPrice) || 0;

  const risk = Math.abs(entry - sl);
  const reward = Math.abs(target - entry);
  const ratio = risk > 0 ? (reward / risk).toFixed(2) : '0';

  return { risk, reward, ratio: `1:${ratio}`, numericRatio: risk > 0 ? reward / risk : 0 };
}

if (typeof window !== 'undefined') {
  window.TradeXPCalculators = { calculateSIP, calculateLumpsum, calculateSWP, calculateRiskReward };
}

