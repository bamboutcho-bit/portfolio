/* Orders, customers and "when this happens, do that" rules. */
export const STEPS = ['new', 'paid', 'sent', 'delivered'];
export const FIELDS = { any: () => true, big: o => o.total >= 20000, first: (o, s) => s.orders.filter(x => x.customer === o.customer).length === 1, vip: (o, s) => s.customers.find(c => c.id === o.customer)?.tags.includes('vip') };
export const ACTIONS = ['email', 'vip', 'call', 'send'];
export const createCrm = () => ({
  customers: [{ id: 1, name: 'Rania Belhaj', tags: [] }, { id: 2, name: 'Studio Cobalt', tags: ['vip'] }, { id: 3, name: 'Yann Morel', tags: [] }],
  orders: [{ id: 101, customer: 1, total: 8900, status: 'paid' }, { id: 102, customer: 2, total: 46000, status: 'sent' }],
  rules: [{ id: 1, when: 'paid', iff: 'any', then: 'email' }, { id: 2, when: 'paid', iff: 'big', then: 'vip' }, { id: 3, when: 'delivered', iff: 'vip', then: 'call' }], tasks: [], log: [], next: 103, nextRule: 4
});
const MAX = 10;
/* Runs the matching rules. A rule can change an order, which may trigger more rules, up to a fixed limit. */
export function fire(s, orderId, depth = 0) {
  if (depth >= MAX) return s;
  const o = s.orders.find(x => x.id === orderId);
  for (const r of s.rules) {
    if (r.when !== o.status || !FIELDS[r.iff](o, s)) continue;
    const entry = { rule: r.id, order: o.id, then: r.then };
    if (r.then === 'vip') s = { ...s, customers: s.customers.map(c => (c.id === o.customer ? { ...c, tags: [...new Set([...c.tags, 'vip'])] } : c)) };
    if (r.then === 'call') s = { ...s, tasks: [...s.tasks, { order: o.id, customer: o.customer }] };
    s = { ...s, log: [entry, ...s.log].slice(0, 40) };
    if (r.then === 'send' && o.status === 'paid') return advance(s, o.id, depth + 1);
  }
  return s;
}
export function advance(s, id, depth = 0) {
  const o = s.orders.find(x => x.id === id), i = STEPS.indexOf(o?.status);
  if (i < 0 || i === STEPS.length - 1) return s;
  return fire({ ...s, orders: s.orders.map(x => (x.id === id ? { ...x, status: STEPS[i + 1] } : x)) }, id, depth);
}
export function addOrder(s, customer, total) {
  if (!s.customers.some(c => c.id === customer)) throw new Error('customer');
  if (!(Number.isFinite(total) && total > 0)) throw new Error('total');
  const id = s.next;
  return fire({ ...s, next: id + 1, orders: [...s.orders, { id, customer, total: Math.round(total), status: 'new' }] }, id);
}
export function addRule(s, r) {
  if (!STEPS.includes(r.when) || !FIELDS[r.iff] || !ACTIONS.includes(r.then)) throw new Error('rule');
  if (s.rules.some(x => x.when === r.when && x.iff === r.iff && x.then === r.then)) throw new Error('same');
  return { ...s, nextRule: s.nextRule + 1, rules: [...s.rules, { ...r, id: s.nextRule }] };
}
export const sales = (s, customer) => s.orders.filter(o => o.status !== 'new' && (!customer || o.customer === customer)).reduce((a, o) => a + o.total, 0);
