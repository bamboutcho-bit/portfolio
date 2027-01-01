/* One server, several devices. A device shows its own changes at once and sends them when it can. */
export const STATUS = ['pending', 'in_progress', 'completed'];
export const createServer = (tasks = {}) => ({ seq: 0, tasks, log: [], seen: [] });
export const createDevice = (name, server) => ({ name, online: true, tasks: server.tasks, seq: server.seq, queue: [], made: 0, news: [] });
/* Applies one change. Unknown tasks are ignored, so a late edit cannot revive a deleted task. */
export function apply(tasks, op) {
  if (op.type === 'add') return { ...tasks, [op.task]: { id: op.task, title: op.title, status: 'pending' } };
  if (!tasks[op.task]) return tasks;
  if (op.type === 'remove') { const { [op.task]: _, ...rest } = tasks; return rest; }
  return { ...tasks, [op.task]: { ...tasks[op.task], ...(op.type === 'move' ? { status: op.status } : { title: op.title }) } };
}
export function change(d, op) {
  if (op.type === 'add' && !op.title.trim()) throw new Error('title');
  if (op.type === 'move' && !STATUS.includes(op.status)) throw new Error('status');
  const made = d.made + 1, full = { ...op, id: `${d.name}-${made}`, from: d.name, ...(op.type === 'add' ? { task: `${d.name}-t${made}`, title: op.title.trim() } : {}) };
  return { ...d, made, queue: [...d.queue, full], tasks: apply(d.tasks, full) };
}
/* Receiving the same change twice has no effect. */
export function receive(s, op) {
  if (s.seen.includes(op.id)) return s;
  const seq = s.seq + 1;
  return { seq, seen: [...s.seen, op.id], tasks: apply(s.tasks, op), log: [...s.log, { seq, op }] };
}
export function sync(s, d) {
  if (!d.online) return [s, d];
  for (const op of d.queue) s = receive(s, op);
  const news = s.log.filter(l => l.seq > d.seq && l.op.from !== d.name).map(l => l.op);
  return [s, { ...d, queue: [], seq: s.seq, tasks: s.tasks, news: [...news.reverse(), ...d.news].slice(0, 4) }];
}
export const stats = tasks => { const all = Object.values(tasks); return Object.fromEntries(STATUS.map(k => [k, all.filter(t => t.status === k).length])); };
