// Converts between nominal rates (compounded m times a year) and effective annual rates. No DOM.
import { periodicRate } from './fin.js';

/** Compounding periods per year. Continuous is Infinity. */
export const FREQ = { annual: 1, semiannual: 2, quarterly: 4, monthly: 12, biweekly: 26, weekly: 52, daily: 365, continuous: Infinity };

/** Effective annual rate (fraction) of a nominal rate (fraction) compounded m times a year. */
export function ear(nominal, m) {
  return periodicRate(nominal, m, 1);
}

/** Nominal rate (fraction) compounded m times a year that gives effective annual rate e. */
export function nominalFrom(e, m) {
  return m === Infinity ? Math.log1p(e) : m * ((1 + e) ** (1 / m) - 1);
}

/**
 * Equivalent rates for one input. rate is a percent (5 means 5%). basis is a key of FREQ
 * (the rate is nominal, compounded that often) or 'effective' (the rate is an effective annual rate).
 * Each row also grows $10,000 for one year at that row's nominal rate; every row ends at the same amount.
 */
export function convert(rate, basis = 'monthly') {
  const r = Math.max(0, Number(rate) || 0) / 100;
  const e = basis === 'effective' ? r : ear(r, FREQ[basis] ?? 12);
  const rows = Object.entries(FREQ).map(([name, m]) => {
    const nominal = nominalFrom(e, m);
    const balance = 10000 * (m === Infinity ? Math.exp(nominal) : (1 + nominal / m) ** m);
    return { name, periods: m, nominal, periodic: m === Infinity ? null : nominal / m, balance, interest: balance - 10000 };
  });
  return { ear: e, rows };
}

/**
 * Canadian mortgage rates are quoted compounded semi-annually. Returns the monthly nominal rate
 * that matches a semi-annual rate, and its monthly periodic rate. Rate is a percent.
 */
export function mortgageMonthly(semi) {
  const nominal = nominalFrom(ear(Math.max(0, Number(semi) || 0) / 100, 2), 12);
  return { nominal, periodic: nominal / 12 };
}
