/* Player queue and a small music generator. Every track is composed from its seed. */
export const TRACKS = [
  { id: 1, title: 'Medina after rain', artist: 'Lina Sefi', bpm: 84, seed: 7, scale: [0, 2, 3, 7, 9], root: 220 },
  { id: 2, title: 'Night bus to Fes', artist: 'Kasbah Tapes', bpm: 104, seed: 21, scale: [0, 1, 4, 5, 7, 8], root: 196 },
  { id: 3, title: 'Paper lanterns', artist: 'Noor & Co', bpm: 92, seed: 33, scale: [0, 2, 4, 7, 9], root: 261.6 },
  { id: 4, title: 'Tide table', artist: 'Bouregreg', bpm: 116, seed: 48, scale: [0, 3, 5, 7, 10], root: 174.6 }
];
export const random = seed => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const STEPS = 32;
export function compose(track) {
  const r = random(track.seed), at = d => track.root * 2 ** (track.scale[d % track.scale.length] / 12 + Math.floor(d / track.scale.length));
  let d = 3;
  return Array.from({ length: STEPS }, (_, i) => { d = Math.max(0, Math.min(9, d + Math.floor(r() * 5) - 2)); return { lead: r() < (i % 2 ? 0.45 : 0.8) ? at(d) : 0, bass: i % 8 === 0 ? track.root / 2 * (r() < 0.3 ? 1.5 : 1) : 0, kick: i % 8 === 0 || (i % 16 === 10), hat: i % 4 === 2 }; });
}
export const createPlayer = (ids = TRACKS.map(t => t.id)) => ({ queue: ids, at: 0, repeat: 'all', shuffle: false, liked: [] });
export const current = p => p.queue[p.at];
/* Moves on. Returns null for `at` only when the queue is over. */
export function next(p, r = Math.random) {
  if (p.repeat === 'one') return p;
  if (p.shuffle && p.queue.length > 1) { const step = 1 + Math.floor(r() * (p.queue.length - 1)); return { ...p, at: (p.at + step) % p.queue.length }; }
  if (p.at + 1 < p.queue.length) return { ...p, at: p.at + 1 };
  return p.repeat === 'all' ? { ...p, at: 0 } : { ...p, ended: true };
}
export const previous = p => ({ ...p, at: (p.at + p.queue.length - 1) % p.queue.length });
export const like = (p, id) => ({ ...p, liked: p.liked.includes(id) ? p.liked.filter(x => x !== id) : [...p.liked, id] });
export function addPost(posts, text, trackId) {
  const clean = text.trim().slice(0, 280);
  if (!clean) throw new Error('empty');
  return [{ id: Math.max(0, ...posts.map(p => p.id)) + 1, who: 'you', text: clean, trackId, likes: 0 }, ...posts];
}
