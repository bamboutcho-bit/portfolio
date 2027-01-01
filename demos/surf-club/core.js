/* Reads the sea for a beginner-friendly beach break and prepares a booking. */
export function rate({ height, period, wind }) {
  if (![height, period, wind].every(Number.isFinite)) return { score: 0, level: 'unknown' };
  const size = height < 0.3 ? 0 : height <= 1.5 ? 2 : height <= 2.2 ? 1 : 0;
  const shape = period >= 10 ? 2 : period >= 7 ? 1 : 0, air = wind <= 15 ? 1 : 0;
  const level = height < 0.3 ? 'flat' : height <= 1.2 && wind <= 30 ? 'beginner' : height <= 2.2 ? 'intermediate' : 'expert';
  return { score: size + shape + air, level };
}
export const PACKS = { 1: 150, 6: 500, 10: 700 };
export const coaches = (adults, children) => Math.ceil(adults / 6) + Math.ceil(children / 4);
export function booking({ adults, children, pack }) {
  const people = adults + children;
  if (!Number.isInteger(people) || adults < 0 || children < 0 || people < 1) throw new Error('people');
  if (!PACKS[pack]) throw new Error('pack');
  return { people, coaches: coaches(adults, children), price: PACKS[pack] * people };
}
/* Joins the sea and wind answers hour by hour and keeps daylight. */
export function merge(sea, air) {
  const wind = new Map(air.hourly.time.map((t, i) => [t, air.hourly.wind_speed_10m[i]]));
  return sea.hourly.time.map((time, i) => ({ time, height: sea.hourly.wave_height[i], period: sea.hourly.wave_period[i], wind: wind.get(time) }))
    .filter(x => { const hr = +x.time.slice(11, 13); return hr >= 8 && hr <= 18 && hr % 2 === 0 && [x.height, x.period, x.wind].every(Number.isFinite); });
}
export const best = hours => hours.reduce((a, b) => (!a || rate(b).score > rate(a).score ? b : a), null);
