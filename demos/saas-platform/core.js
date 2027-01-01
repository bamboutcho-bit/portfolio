/* GitOps release model: a change goes through checks, then replaces pods one by one.
   Rule that must always hold: ready pods never drop below the wanted number. */
export const STAGES = ['test', 'image', 'scan', 'sync', 'rollout'];
export const FLAWS = { test: 'test', vulnerable: 'scan' };
const CRASH_LIMIT = 3;

export const createState = (wanted = 3) => ({
  wanted, nextPod: wanted + 1, nextVersion: 2, live: 1, history: [1], run: null, log: [{ code: 'start', v: 1 }],
  pods: Array.from({ length: wanted }, (_, i) => ({ id: i + 1, v: 1, ready: true }))
});
export const readyPods = s => s.pods.filter(p => p.ready).length;
const note = (s, code, v) => ({ ...s, log: [{ code, v }, ...s.log].slice(0, 40) });

export function push(s, flaw = 'none') {
  if (s.run?.status === 'running') return s;
  const v = s.nextVersion;
  return note({ ...s, nextVersion: v + 1, run: { v, flaw, stage: 0, status: 'running', tries: 0 } }, 'push', v);
}
export function rollback(s) {
  if (s.run?.status === 'running' || s.history.length < 2) return s;
  const v = s.history[s.history.length - 2];
  return note({ ...s, run: { v, flaw: 'none', stage: 4, status: 'running', tries: 0, back: true } }, 'rollback', v);
}
const end = (s, status, code) => note({ ...s, run: { ...s.run, status } }, code, s.run.v);

/* One step forward in time. */
export function tick(s) {
  const r = s.run;
  if (r?.status !== 'running') return s;
  const stage = STAGES[r.stage];
  if (stage !== 'rollout') {
    if (FLAWS[r.flaw] === stage) return end(s, 'stopped', 'stop-' + stage);
    return note({ ...s, run: { ...r, stage: r.stage + 1 } }, 'pass-' + stage, r.v);
  }
  const starting = s.pods.find(p => !p.ready);
  if (starting) {
    if (r.flaw === 'crash') {
      if (r.tries + 1 >= CRASH_LIMIT) return end({ ...s, pods: s.pods.filter(p => p.ready) }, 'stopped', 'stop-crash');
      return { ...s, run: { ...r, tries: r.tries + 1 } };
    }
    const pods = s.pods.map(p => (p.id === starting.id ? { ...p, ready: true } : p));
    const old = pods.find(p => p.v !== r.v);
    return note({ ...s, pods: old ? pods.filter(p => p.id !== old.id) : pods }, 'swap', r.v);
  }
  if (s.pods.some(p => p.v !== r.v)) return { ...s, nextPod: s.nextPod + 1, pods: [...s.pods, { id: s.nextPod, v: r.v, ready: false }] };
  const history = r.back ? s.history.slice(0, -1) : [...s.history, r.v];
  return end({ ...s, live: r.v, history }, 'live', 'live');
}
