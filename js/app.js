// UI wiring for Interest Rate Converter. One rate drives the equivalence table; the mortgage rate is separate.
import { $, num, pct, money, readForm, onInput, kpis, table, ready } from './ui.js';
import { convert, mortgageMonthly } from './calc.js';

const form = $('#inputs');
const NAMES = {
  annual: 'Annual', semiannual: 'Semi-annual', quarterly: 'Quarterly', monthly: 'Monthly',
  biweekly: 'Biweekly', weekly: 'Weekly', daily: 'Daily', continuous: 'Continuous',
};

function render() {
  const v = readForm(form);
  const rate = Math.max(0, v.rate);
  const r = convert(rate, v.basis);
  const m = mortgageMonthly(Math.max(0, v.mort));
  const monthly = r.rows.find((x) => x.name === 'monthly');

  kpis($('#kpis'), [
    { label: 'Effective annual rate (EAR)', value: pct(r.ear, 4), tone: 'main' },
    { label: 'Monthly nominal rate', value: pct(monthly.nominal, 4) },
    { label: 'Mortgage, monthly nominal', value: pct(m.nominal, 4) },
    { label: 'Interest on $10,000 in one year', value: money(monthly.interest) },
  ]);

  $('#verdict').textContent = v.basis === 'effective'
    ? `An effective annual rate of ${pct(rate / 100, 2)} is ${pct(monthly.nominal, 4)} compounded monthly.`
    : `${pct(rate / 100, 2)} compounded ${form.elements.namedItem('basis').selectedOptions[0].text.toLowerCase()} is ${pct(r.ear, 4)} effective over a year.`;

  table($('#table'), ['Compounding', 'Periods a year', 'Nominal rate', 'Per period', '$10,000 after 1 year', 'Interest earned'],
    r.rows.map((x) => [
      NAMES[x.name],
      x.periods === Infinity ? 'Continuous' : num(x.periods),
      pct(x.nominal, 4),
      x.periodic === null ? 'n/a' : pct(x.periodic, 4),
      money(x.balance),
      money(x.interest),
    ]),
    { num: [1, 2, 3, 4, 5] });

  $('#mortgage').textContent = `${pct(Math.max(0, v.mort) / 100, 2)} compounded semi-annually is ${pct(m.nominal, 4)} compounded monthly, or ${pct(m.periodic, 4)} a month for payments.`;
}

onInput(form, render);
render();
ready();
