/* Each stage remembers a fingerprint of its inputs. If the inputs change, the stage is no longer fresh. */
export const STAGES = ['research', 'script', 'approval', 'render'];
export const hash = value => { const t = JSON.stringify(value); let x = 0x811c9dc5; for (let i = 0; i < t.length; i++) { x ^= t.charCodeAt(i); x = Math.imul(x, 0x01000193); } return (x >>> 0).toString(16).padStart(8, '0'); };
export const COST = { research: 0, script: 0, render: 4 };
export const createProject = () => ({ topic: 'tea', facts: [{ text: 'a', source: 'encyclopedia' }, { text: 'b', source: 'museum' }, { text: 'c', source: '' }], edit: '', out: {}, spent: 0, budget: 5, runs: 0 });
const inputs = {
  research: p => [p.topic, p.facts], script: p => [p.out.research?.print, p.edit],
  approval: p => [p.out.script?.print, p.out.script?.data], render: p => [p.out.approval?.print, p.out.script?.data]
};
export const print = (p, stage) => hash(inputs[stage](p));
export function status(p, stage) {
  const i = STAGES.indexOf(stage);
  if (i && status(p, STAGES[i - 1]) !== 'fresh') return p.out[stage] ? 'stale' : 'blocked';
  return !p.out[stage] ? 'todo' : p.out[stage].print === print(p, stage) ? 'fresh' : 'stale';
}
export const unsourced = p => p.facts.filter(f => !f.source.trim());
const MAKE = { research: p => p.facts.filter(f => f.text), script: p => ({ lines: p.out.research.data.map(f => f.text), edit: p.edit }), approval: () => true, render: () => true };
export function run(p, stage) {
  const i = STAGES.indexOf(stage);
  if (i && status(p, STAGES[i - 1]) !== 'fresh') throw new Error('blocked');
  if (status(p, stage) === 'fresh') return p; // nothing changed, so nothing is done twice
  if (stage === 'approval' && unsourced(p).length) throw new Error('unsourced');
  const cost = COST[stage] || 0;
  if (p.spent + cost > p.budget) throw new Error('budget'); // checked before spending
  return { ...p, spent: p.spent + cost, runs: p.runs + 1, out: { ...p.out, [stage]: { print: print(p, stage), data: MAKE[stage](p) } } };
}
