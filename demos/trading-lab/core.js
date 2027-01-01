/* An honest backtest: costs included, no look into the future, and an unseen part kept for the exam. */
export function prices(seed, n = 1600) {
  let a = seed >>> 0, p = 2000, drift = 0;
  const r = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return Array.from({ length: n }, (_, i) => { if (i % 90 === 0) drift = (r() - 0.5) * 0.0024; p *= 1 + drift + (r() + r() + r() - 1.5) * 0.007; return p; });
}
export const average = (xs, n) => { let sum = 0; return xs.map((x, i) => { sum += x; if (i >= n) sum -= xs[i - n]; return i >= n - 1 ? sum / n : null; }); };
/* Buys when the fast average is above the slow one. A signal seen at bar i is traded at bar i + 1. */
export function backtest(xs, { fast, slow, cost = 0.0015 }) {
  if (!(fast > 0 && fast < slow)) throw new Error('periods');
  const f = average(xs, fast), sl = average(xs, slow), equity = [1], trades = [];
  let entry = 0, cash = 1;
  for (let i = 1; i < xs.length; i++) {
    const want = sl[i - 1] !== null && f[i - 1] > sl[i - 1];
    if (want && !entry) entry = xs[i] * (1 + cost);
    else if (!want && entry) { const gain = (xs[i] * (1 - cost)) / entry; cash *= gain; trades.push(gain - 1); entry = 0; }
    equity.push(entry ? cash * xs[i] / entry : cash);
  }
  if (entry) { const gain = (xs.at(-1) * (1 - cost)) / entry; trades.push(gain - 1); equity[equity.length - 1] = cash * gain; }
  const won = trades.filter(t => t > 0).reduce((a, b) => a + b, 0), lost = -trades.filter(t => t < 0).reduce((a, b) => a + b, 0);
  let peak = 1, drop = 0;
  for (const e of equity) { peak = Math.max(peak, e); drop = Math.max(drop, 1 - e / peak); }
  return { equity, trades: trades.length, total: equity.at(-1) - 1, drop, factor: lost ? won / lost : won ? Infinity : 0, wins: trades.length ? trades.filter(t => t > 0).length / trades.length : 0 };
}
export const LIMITS = { factor: 1.3, trades: 10 };
export function exam(xs, params) {
  const cut = Math.floor(xs.length * 0.6), train = backtest(xs.slice(0, cut), params), test = backtest(xs.slice(cut), params);
  const ok = r => r.factor >= LIMITS.factor && r.trades >= LIMITS.trades;
  return { cut, train, test, passed: ok(train) && ok(test), reason: [train, test].some(r => r.trades < LIMITS.trades) ? 'few' : !ok(train) ? 'train' : !ok(test) ? 'test' : 'ok' };
}
