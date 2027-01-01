/* Circuit breaker and order flow. Time is always passed in, so every case can be tested. */
export const LIMIT = 3, COOLDOWN = 5000, TIMEOUT = 1000;
export const createBreaker = () => ({ state: 'closed', failures: 0, openedAt: 0 });
export const ready = (b, now) => (b.state === 'open' && now - b.openedAt >= COOLDOWN ? { ...b, state: 'half' } : b);
export function record(b, ok, now) {
  if (ok) return createBreaker();
  const failures = b.failures + 1;
  return b.state === 'half' || failures >= LIMIT ? { state: 'open', failures, openedAt: now } : { ...b, failures };
}
export const createShop = () => ({ breaker: createBreaker(), health: 'up', stock: 20, orders: [], outbox: [], notified: [], seq: 1 });
const COST = { up: 40, slow: TIMEOUT, down: 15 };
export function order(s, now) {
  const breaker = ready(s.breaker, now), id = s.seq, spans = [{ name: 'gateway', at: 0, ms: 12 }, { name: 'orders', at: 12, ms: 18 }];
  const done = (status, extra = {}) => { const o = { id, status, spans, ms: Math.max(...spans.map(x => x.at + x.ms)) }; return { ...s, seq: id + 1, breaker, orders: [o, ...s.orders].slice(0, 12), ...extra }; };
  if (breaker.state === 'open') return done('rejected'); // answers at once, without touching stock
  const ok = s.health === 'up';
  spans.push({ name: 'stock', at: 30, ms: COST[s.health], failed: !ok });
  const after = record(breaker, ok, now);
  if (!ok) return done('failed', { breaker: after });
  if (s.stock < 1) return done('soldout', { breaker: after });
  spans.push({ name: 'kafka', at: 72, ms: 6 });
  return done('placed', { breaker: after, stock: s.stock - 1, outbox: [...s.outbox, id] });
}
/* The notification service reads order events later, on its own. */
export const notify = s => (s.outbox.length ? { ...s, notified: [s.outbox[0], ...s.notified].slice(0, 8), outbox: s.outbox.slice(1) } : s);
