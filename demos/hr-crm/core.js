/* Billing rules for a recruitment firm. All amounts are whole cents. */
const whole = n => { if (!Number.isFinite(n) || n <= 0) throw new Error('amount'); return Math.round(n); };
export const VAT = 20;

export function fee(q) {
  if (q.kind === 'salary') return whole((q.salary * q.rate) / 100);
  if (q.kind === 'flat') return whole(q.amount);
  if (q.kind === 'daily') return whole(q.days * q.amount);
  throw new Error('kind');
}
/* The balance is what is left, so the two parts always add up to the total. */
export const split = (total, pct) => { const deposit = Math.round((total * pct) / 100); return { deposit, balance: total - deposit }; };
export const withVat = ht => { const vat = Math.round((ht * VAT) / 100); return { ht, vat, ttc: ht + vat }; };
export const nextNumber = (invoices, year) => `F-${year}-${String(Math.max(0, ...invoices.filter(i => i.year === year).map(i => i.seq)) + 1).padStart(3, '0')}`;

export function addQuote(s, q) {
  if (!s.clients.some(c => c.id === q.clientId)) throw new Error('client');
  if (!q.job?.trim()) throw new Error('job');
  const id = Math.max(0, ...s.quotes.map(x => x.id)) + 1;
  return { ...s, quotes: [...s.quotes, { ...q, job: q.job.trim(), id, total: fee(q), status: 'draft' }] };
}
export const sign = (s, id) => ({ ...s, quotes: s.quotes.map(q => (q.id === id ? { ...q, status: 'signed' } : q)) });

export function issue(s, quoteId, type, date) {
  const q = s.quotes.find(x => x.id === quoteId), mine = s.invoices.filter(i => i.quoteId === quoteId);
  if (q?.status !== 'signed') throw new Error('unsigned');
  if (mine.some(i => i.type === type)) throw new Error('twice');
  const first = mine.find(i => i.type === 'deposit');
  if (type === 'balance' && !first) throw new Error('order');
  // The percentage is copied onto the invoice: later changes to the settings never touch it.
  const pct = first ? first.pct : s.depositPct, year = +date.slice(0, 4), number = nextNumber(s.invoices, year);
  return { ...s, invoices: [...s.invoices, { number, year, seq: +number.slice(-3), quoteId, type, pct, date, paid: false, ...withVat(split(q.total, pct)[type]) }] };
}
export const pay = (s, number) => ({ ...s, invoices: s.invoices.map(i => (i.number === number ? { ...i, paid: true } : i)) });
/* GDPR: the person disappears, the accounts stay. */
export const anonymise = (s, id) => ({ ...s, clients: s.clients.map(c => (c.id === id ? { ...c, contact: '', email: '', anonymous: true } : c)) });
export const totals = s => ({ paid: s.invoices.filter(i => i.paid).reduce((a, i) => a + i.ttc, 0), due: s.invoices.filter(i => !i.paid).reduce((a, i) => a + i.ttc, 0) });

export function sample(year = 2027) {
  let s = { depositPct: 30, invoices: [], quotes: [], clients: [{ id: 1, name: 'Atelier Lumen', contact: 'Claire Aubin', email: 'claire@lumen.example' }, { id: 2, name: 'Novalis Santé', contact: 'Marc Perrot', email: 'marc@novalis.example' }, { id: 3, name: 'Port & Fils', contact: 'Inès Port', email: 'ines@port.example' }] };
  s = addQuote(s, { clientId: 1, job: 'Product designer', kind: 'salary', salary: 4800000, rate: 18 });
  s = addQuote(s, { clientId: 2, job: 'Data engineer', kind: 'flat', amount: 750000 });
  s = addQuote(s, { clientId: 3, job: 'Sourcing', kind: 'daily', days: 6, amount: 52000 });
  s = issue(sign(s, 1), 1, 'deposit', `${year}-01-04`);
  return pay(s, s.invoices[0].number);
}
