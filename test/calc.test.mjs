import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convert, mortgageMonthly, ear, nominalFrom } from '../js/calc.js';

const near = (a, b, tol = 0.000005) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);
const row = (r, name) => r.rows.find((x) => x.name === name);

// Hand check: (1 + 0.12/12)^12 = 1.01^12 = 1.12682503, so EAR = 12.6825%.
test('12% nominal compounded monthly is an effective annual rate of 12.6825%', () => {
  near(convert(12, 'monthly').ear, 0.126825, 0.0000005);
});

// Hand check: EAR = 1.025^2 - 1 = 0.050625. Monthly nominal = 12 x (1.050625^(1/12) - 1) = 0.049487.
test('5% semi-annual (Canadian mortgage) is 4.9487% compounded monthly', () => {
  near(mortgageMonthly(5).nominal, 0.049487, 0.0000005);
});

// Hand check: e^0.06 = 1 + 0.06 + 0.0018 + 0.000036 + 0.00000054 = 1.06183654, so EAR = 6.1837%.
test('6% continuous compounding is an effective annual rate of 6.1837%', () => {
  near(ear(0.06, Infinity), 0.0618365, 0.0000005);
});

// Hand check: 1.1^(1/12) = 1.00797414, so the monthly nominal = 12 x 0.00797414 = 9.5690%.
test('10% effective converts to 9.5690% compounded monthly', () => {
  near(nominalFrom(0.1, 12), 0.0956897, 0.0000005);
});

// Hand check: $10,000 at 12% compounded monthly grows to 10000 x 1.12682503 = 11268.25.
test('$10,000 at 12% monthly is worth 11268.25 after one year, same as every equivalent row', () => {
  const r = convert(12, 'monthly');
  near(row(r, 'monthly').balance, 11268.25, 0.005);
  near(row(r, 'annual').balance, 11268.25, 0.005);
  near(row(r, 'daily').balance, 11268.25, 0.005);
});

test('periodic rate for monthly is 1% a month when the nominal rate is 12%', () => {
  near(row(convert(12, 'monthly'), 'monthly').periodic, 0.01, 1e-9);
});

test('zero and negative rates give zeros, never NaN', () => {
  const z = convert(0, 'monthly');
  assert.equal(z.ear, 0);
  assert.equal(row(z, 'continuous').periodic, null);
  assert.equal(convert(-5, 'annual').ear, 0);
  assert.equal(mortgageMonthly(0).nominal, 0);
});
