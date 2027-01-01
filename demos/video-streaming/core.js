/* A small event log in the style of Kafka: events are kept, and each service remembers how far it has read. */
export const SERVICES = { encoder: 'film.uploaded', catalogue: 'film.encoded', stats: 'playback.started', recommend: 'playback.started' };
export const createBus = () => ({ topics: { 'film.uploaded': [], 'film.encoded': [], 'playback.started': [] }, services: Object.fromEntries(Object.keys(SERVICES).map(k => [k, { up: true, offset: 0 }])), films: [], views: {}, likes: {}, seq: 1, log: [] });
export function publish(b, topic, data) {
  if (!b.topics[topic]) throw new Error('topic');
  const e = { id: b.seq, topic, data };
  return { ...b, seq: b.seq + 1, topics: { ...b.topics, [topic]: [...b.topics[topic], e] }, log: [{ id: e.id, kind: 'event', topic, film: data.title }, ...b.log].slice(0, 30) };
}
export const toggle = (b, name) => ({ ...b, services: { ...b.services, [name]: { ...b.services[name], up: !b.services[name].up } } });
export const lag = (b, name) => b.topics[SERVICES[name]].length - b.services[name].offset;
const HANDLE = {
  encoder: (b, e) => publish(b, 'film.encoded', e.data),
  catalogue: (b, e) => (b.films.some(f => f.title === e.data.title) ? b : { ...b, films: [...b.films, e.data] }),
  stats: (b, e) => ({ ...b, views: { ...b.views, [e.data.title]: (b.views[e.data.title] || 0) + 1 } }),
  recommend: (b, e) => ({ ...b, likes: { ...b.likes, [e.data.genre]: (b.likes[e.data.genre] || 0) + 1 } })
};
/* Each running service reads one event. A stopped service keeps its place and catches up later. */
export function step(b) {
  for (const name of Object.keys(SERVICES)) {
    const sv = b.services[name];
    if (!sv.up || !lag(b, name)) continue;
    const e = b.topics[SERVICES[name]][sv.offset];
    b = HANDLE[name](b, e);
    b = { ...b, services: { ...b.services, [name]: { ...sv, offset: sv.offset + 1 } } };
  }
  return b;
}
export const favourite = b => Object.entries(b.likes).sort((x, y) => y[1] - x[1])[0]?.[0] || null;
export const suggestions = b => b.films.filter(f => f.genre === favourite(b));
