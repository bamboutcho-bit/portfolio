/* Basket, payment and orders. Prices are whole cents and already include VAT. */
export const GOODS = [['bowl', 2400, 6], ['rug', 18900, 2], ['lamp', 7900, 4], ['tray', 5200, 5], ['basket', 3100, 8], ['tile', 950, 40]].map(([id, price, stock]) => ({ id, price, stock }));
export const FREE_FROM = 10000, SHIPPING = 690, VAT = 20;
export const createShop = () => ({ goods: GOODS, cart: {}, orders: [] });
const find = (s, id) => s.goods.find(g => g.id === id);
export function setCount(s, id, n) {
  const g = find(s, id);
  if (!g) throw new Error('unknown');
  const cart = { ...s.cart }, count = Math.max(0, Math.min(g.stock, Math.trunc(n) || 0));
  if (count) cart[id] = count; else delete cart[id];
  return { ...s, cart };
}
export const lines = s => Object.entries(s.cart).map(([id, count]) => ({ id, count, price: find(s, id).price, sum: find(s, id).price * count }));
export function totals(ls) {
  const goods = ls.reduce((a, l) => a + l.sum, 0), shipping = !goods || goods >= FREE_FROM ? 0 : SHIPPING, total = goods + shipping;
  return { goods, shipping, total, vat: total - Math.round(total / (1 + VAT / 100)) };
}
/* The order keeps its own copy of prices. Stock and basket change only if the payment is accepted. */
export function checkout(s, { email, accepted, key }) {
  const done = s.orders.find(o => o.key === key);
  if (done) return s; // pressing "pay" twice never charges twice
  const ls = lines(s);
  if (!ls.length) throw new Error('empty');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('email');
  if (ls.some(l => l.count > find(s, l.id).stock)) throw new Error('stock');
  if (!accepted) throw new Error('declined');
  const order = { key, number: 1001 + s.orders.length, email, lines: ls, ...totals(ls) };
  return { goods: s.goods.map(g => ({ ...g, stock: g.stock - (s.cart[g.id] || 0) })), cart: {}, orders: [order, ...s.orders] };
}
