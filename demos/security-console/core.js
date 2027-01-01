/* Scope rules, redaction, and findings rebuilt from events. */
const escape = x => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
export const matches = (pattern, host) => new RegExp('^' + escape(pattern.trim().toLowerCase()).replace(/\*/g, '[a-z0-9.-]+') + '$').test(host);
export function hostOf(text) {
  const raw = text.trim().toLowerCase();
  if (!raw) return '';
  try { return new URL(/^[a-z]+:\/\//.test(raw) ? raw : 'https://' + raw).hostname; } catch { return ''; }
}
/* Nothing is allowed unless a rule says so, and one "deny" beats every "allow". */
export function check(rules, text) {
  const host = hostOf(text);
  if (!host) return { allowed: false, why: 'invalid' };
  const hit = rules.filter(r => matches(r.pattern, host)), deny = hit.find(r => r.effect === 'deny');
  if (deny) return { allowed: false, why: 'deny', rule: deny.pattern, host };
  return hit.length ? { allowed: true, why: 'allow', rule: hit[0].pattern, host } : { allowed: false, why: 'default', host };
}
export const redact = text => text
  .replace(/\beyJ[\w-]+\.[\w-]+\.[\w-]+/g, '[token]')
  .replace(/\b(authorization|cookie|password|token|secret|api[_-]?key)(\s*[:=]\s*)(bearer\s+)?[^\s;,]+/gi, '$1$2[hidden]')
  .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]');
const FLOW = { opened: 'candidate', supported: 'supported', refuted: 'refuted', reported: 'reported' };
/* The same events always give the same screen, which is what makes replay possible. */
export function project(events, upTo = events.length) {
  const findings = new Map(), areas = {};
  for (const e of events.slice(0, upTo)) {
    areas[e.area] = (areas[e.area] || 0) + 1;
    if (e.finding && FLOW[e.type]) {
      const was = findings.get(e.finding);
      if (e.type === 'reported' && was?.status !== 'supported') continue; // never report what was not confirmed
      findings.set(e.finding, { id: e.finding, title: e.title || was?.title, status: FLOW[e.type] });
    }
  }
  return { findings: [...findings.values()], areas };
}
