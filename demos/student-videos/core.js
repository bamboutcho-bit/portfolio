/* A lesson is data: scenes with a length and a caption. It is checked before anything is drawn. */
export const LESSONS = {
  slope: { title: ['The derivative is a slope', 'La dérivée est une pente'], credits: 0, scenes: [['curve', 6, 'شوف هاد المنحنى مزيان'], ['secant', 8, 'خود جوج نقط و جبد la sécante'], ['tangent', 8, 'ملي كيتقربو، كتولي la tangente'], ['result', 6, 'la pente ديالها هي la dérivée']].map(([id, seconds, caption]) => ({ id, seconds, caption })) },
  ohm: { title: ['Ohm’s law', 'La loi d’Ohm'], credits: 0, scenes: [['circuit', 6, 'عندنا circuit بسيط'], ['voltage', 8, 'زيد فـ la tension، كيزيد le courant'], ['resistance', 8, 'زيد فـ la résistance، كينقص le courant'], ['result', 6, 'U = R × I، ما تنساهاش']].map(([id, seconds, caption]) => ({ id, seconds, caption })) }
};
export const length = l => l.scenes.reduce((a, s) => a + s.seconds, 0);
export function sceneAt(l, t) {
  let start = 0;
  for (const [i, s] of l.scenes.entries()) { if (t < start + s.seconds || i === l.scenes.length - 1) return { index: i, scene: s, progress: Math.min(1, Math.max(0, (t - start) / s.seconds)) }; start += s.seconds; }
  return null;
}
export const LIMITS = { min: 20, max: 75, caption: 42, perScene: 4 };
export function validate(l, budget) {
  return [['length', length(l) >= LIMITS.min && length(l) <= LIMITS.max], ['captions', l.scenes.every(s => s.caption.trim() && s.caption.length <= LIMITS.caption)], ['pace', l.scenes.every(s => s.seconds >= LIMITS.perScene)], ['budget', l.credits <= budget]].map(([rule, ok]) => ({ rule, ok }));
}
export const secant = (f, x, d) => (f(x + d) - f(x)) / d;
export const current = (volts, ohms) => { if (ohms <= 0) throw new Error('ohms'); return volts / ohms; };
