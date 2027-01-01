/* Search and repair requests. Names exist in three languages; prices are whole dirhams. */
export const LISTINGS = [
  ['ssd', 'parts', 'new', 620, 12, 8, 'NVMe SSD 1 TB', 'SSD NVMe 1 To', 'قرص SSD سعة 1 تيرابايت'], ['ram', 'parts', 'new', 480, 12, 15, '16 GB DDR5 memory', 'Mémoire DDR5 16 Go', 'ذاكرة DDR5 سعة 16 جيجابايت'],
  ['gpu', 'parts', 'good', 2900, 3, 1, 'Graphics card, 12 GB', 'Carte graphique 12 Go', 'بطاقة رسومات 12 جيجابايت'], ['laptop', 'laptops', 'good', 4200, 6, 2, '14-inch laptop', 'Ordinateur portable 14 pouces', 'حاسوب محمول 14 بوصة'],
  ['phone', 'phones', 'new', 2350, 24, 6, 'Smartphone 256 GB', 'Téléphone 256 Go', 'هاتف ذكي 256 جيجابايت'], ['screen', 'phones', 'new', 390, 6, 0, 'Phone replacement screen', 'Écran de remplacement pour téléphone', 'شاشة بديلة للهاتف'],
  ['mouse', 'accessories', 'new', 215, 12, 30, 'Wireless mouse', 'Souris sans fil', 'فأرة لاسلكية'], ['kit', 'accessories', 'new', 340, 0, 9, 'Precision repair kit', 'Kit de réparation de précision', 'عدة إصلاح دقيقة']
].map(([id, category, condition, price, warranty, stock, en, fr, ar]) => ({ id, category, condition, price, warranty, stock, name: { en, fr, ar } }));
/* "Ecran" finds "Écran", and أ / إ / آ all match ا. */
export const plain = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').trim();
export function search(list, { q = '', category = 'all', condition = 'all', stock = false, sort = 'price' } = {}) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return list.filter(x => (category === 'all' || x.category === category) && (condition === 'all' || x.condition === condition) && (!stock || x.stock > 0) && words.every(w => Object.values(x.name).some(n => plain(n).includes(w))))
    .sort((a, b) => (sort === 'warranty' ? b.warranty - a.warranty : a.price - b.price));
}
export const STEPS = ['open', 'quoted', 'accepted', 'working', 'done'];
export function advance(r, { price } = {}) {
  const i = STEPS.indexOf(r.status);
  if (i === STEPS.length - 1) throw new Error('finished');
  if (r.status === 'open' && !(price > 0)) throw new Error('price');
  return { ...r, status: STEPS[i + 1], ...(r.status === 'open' ? { price } : {}) };
}
export function buy(list, id) {
  if (!(list.find(x => x.id === id)?.stock > 0)) throw new Error('stock');
  return list.map(x => (x.id === id ? { ...x, stock: x.stock - 1 } : x));
}
