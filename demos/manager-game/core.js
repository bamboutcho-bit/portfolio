/* A week as a manager: plan three slots a day, then play the Friday show. */
export const SLOTS = 3, DAYS = 5;
export const JOBS = {
  rehearse: { energy: -25, skill: 14, fans: 0, money: 0, place: 'studio' }, record: { energy: -30, skill: 8, fans: 6, money: 0, place: 'studio' },
  interview: { energy: -15, skill: 0, fans: 14, money: 200, place: 'city' }, advert: { energy: -25, skill: 0, fans: 5, money: 900, place: 'city' }, rest: { energy: 35, skill: 0, fans: 0, money: 0, place: 'home' }
};
const clamp = n => Math.max(0, Math.min(100, n));
export const createWeek = () => ({ day: 1, energy: 80, skill: 20, fans: 20, money: 1000, show: null });
export function runDay(w, plan) {
  if (plan.length !== SLOTS || plan.some(p => !JOBS[p])) throw new Error('plan');
  if (w.day >= DAYS) throw new Error('over');
  const notes = [];
  let n = { ...w }, place = null;
  for (const key of plan) {
    const j = JOBS[key];
    if (place && place !== j.place && key !== 'rest') { n.energy = clamp(n.energy - 5); notes.push({ code: 'travel', key }); }
    if (j.energy < 0 && n.energy < -j.energy) { notes.push({ code: 'tired', key }); n.energy = clamp(n.energy + 10); place = 'home'; continue; }
    n = { ...n, energy: clamp(n.energy + j.energy), skill: clamp(n.skill + j.skill), fans: clamp(n.fans + j.fans), money: n.money + j.money };
    notes.push({ code: 'done', key }); place = j.place;
  }
  return { week: { ...n, energy: clamp(n.energy + 20), day: n.day + 1 }, notes };
}
export const WINDOWS = { perfect: 70, good: 150 };
export const judge = ms => (Math.abs(ms) <= WINDOWS.perfect ? 'perfect' : Math.abs(ms) <= WINDOWS.good ? 'good' : 'miss');
/* Notes for the show. The same seed gives the same song. */
export function chart(seed = 5, count = 28, gap = 560) {
  let x = seed;
  return Array.from({ length: count }, (_, i) => { x = (x * 16807) % 2147483647; return { t: 2000 + i * gap, lane: x % 4, hit: null }; });
}
export const accuracy = notes => (notes.length ? notes.reduce((a, n) => a + ({ perfect: 1, good: 0.6 }[n.hit] || 0), 0) / notes.length : 0);
export function finish(w, acc) {
  const score = Math.round(acc * 55 + w.skill * 0.25 + w.fans * 0.15 + w.energy * 0.05);
  return { ...w, show: { acc, score, rank: score >= 80 ? 'S' : score >= 62 ? 'A' : score >= 45 ? 'B' : 'C' } };
}
