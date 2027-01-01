/* One set of rules used by the website and the phone app. Times are minutes since midnight. */
export const SERVICES = { groom: { minutes: 60, price: 180, trainer: 'Salma' }, puppy: { minutes: 45, price: 150, trainer: 'Adam' }, recall: { minutes: 90, price: 260, trainer: 'Adam' } };
export const OPEN = 9 * 60, CLOSE = 18 * 60, STEP = 30;
export const PRODUCTS = [['food', 95, 12], ['lead', 120, 5], ['ball', 35, 20], ['bed', 340, 2]].map(([id, price, stock]) => ({ id, price, stock }));
export const createShop = () => ({ bookings: [{ id: 1, day: 0, start: 600, service: 'puppy', pet: 'Simba', from: 'web' }], products: PRODUCTS, next: 2 });
export const clock = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const overlap = (a, b) => a.start < b.start + SERVICES[b.service].minutes && b.start < a.start + SERVICES[a.service].minutes;
const busy = (s, wish) => s.bookings.some(b => b.day === wish.day && SERVICES[b.service].trainer === SERVICES[wish.service].trainer && overlap(b, wish));
/* A trainer can only be in one place, so their other services block the slot too. */
export function slots(s, day, service) {
  const out = [];
  for (let start = OPEN; start + SERVICES[service].minutes <= CLOSE; start += STEP) out.push({ start, free: !busy(s, { day, start, service }) });
  return out;
}
export function book(s, { day, start, service, pet, from }) {
  if (!SERVICES[service]) throw new Error('service');
  if (!pet?.trim()) throw new Error('pet');
  if (start < OPEN || start + SERVICES[service].minutes > CLOSE || start % STEP) throw new Error('time');
  if (busy(s, { day, start, service })) throw new Error('taken');
  return { ...s, next: s.next + 1, bookings: [...s.bookings, { id: s.next, day, start, service, pet: pet.trim(), from }] };
}
export const cancel = (s, id) => ({ ...s, bookings: s.bookings.filter(b => b.id !== id) });
export function reserve(s, id) {
  if (!(s.products.find(p => p.id === id)?.stock > 0)) throw new Error('stock');
  return { ...s, products: s.products.map(p => (p.id === id ? { ...p, stock: p.stock - 1 } : p)) };
}
