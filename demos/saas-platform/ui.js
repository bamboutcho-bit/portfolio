import { T, h, s, btn, pick, box, pill, mount } from '../kit.js';
import { STAGES, createState, push, rollback, tick, readyPods } from './core.js';
let st = createState(), flaw = 'none', served = 0;
const NAMES = { test: [T('Tests', 'Tests'), 'GitHub Actions'], image: [T('Image', 'Image'), 'Docker'], scan: [T('Security scan', 'Analyse de sécurité'), 'Trivy'], sync: [T('Sync', 'Synchronisation'), 'Argo CD'], rollout: [T('Rolling update', 'Mise à jour progressive'), 'Kubernetes'] };
const SAY = v => ({ start: T(`Version ${v} is serving visitors`, `La version ${v} sert les visiteurs`), push: T(`Version ${v} merged to main`, `Version ${v} fusionnée dans main`), rollback: T(`Going back to version ${v}`, `Retour à la version ${v}`), 'pass-test': T('Tests passed', 'Tests réussis'), 'pass-image': T('Image built', 'Image construite'), 'pass-scan': T('No serious vulnerability', 'Aucune vulnérabilité grave'), 'pass-sync': T('The server now follows git', 'Le serveur suit git'), swap: T('New pod ready, one old pod stopped', 'Nouveau pod prêt, un ancien arrêté'), 'stop-test': T(`Version ${v} stopped: a test failed. Nothing reached the server.`, `Version ${v} arrêtée : un test a échoué. Rien n’a atteint le serveur.`), 'stop-scan': T(`Version ${v} stopped: vulnerable package. Nothing reached the server.`, `Version ${v} arrêtée : paquet vulnérable. Rien n’a atteint le serveur.`), 'stop-crash': T(`Version ${v} never became ready. The old pods kept working.`, `La version ${v} n’a jamais été prête. Les anciens pods ont continué.`), live: T(`Version ${v} is live`, `La version ${v} est en ligne`) });
const star8 = (fill, mark) => s('svg', { viewBox: '-50 -50 100 100', 'aria-hidden': 'true' }, s('polygon', { points: star(48), fill }), s('text', { y: 9, 'text-anchor': 'middle', 'font-size': 28, fill: '#fff' }, mark));
const view = () => {
  const r = st.run, busy = r?.status === 'running';
  return [
    h('div', { class: 'row end' }, pick('flaw', T('What is in the next version?', 'Que contient la prochaine version ?'), flaw, [['none', T('A good change', 'Un bon changement')], ['test', T('A bug that a test catches', 'Un bug détecté par un test')], ['vulnerable', T('A vulnerable package', 'Un paquet vulnérable')], ['crash', T('A crash at start-up', 'Un plantage au démarrage')]], v => { flaw = v; }),
      btn(T('Release it', 'Publier'), () => { st = push(st, flaw); app.draw(); }, { class: 'go', disabled: busy }), btn(T('Roll back', 'Revenir en arrière'), () => { st = rollback(st); app.draw(); }, { disabled: busy || st.history.length < 2 })),
    h('div', { class: 'row' }, STAGES.map((k, i) => {
      const done = r && (r.stage > i || r.status === 'live'), here = r && r.stage === i, bad = here && r.status === 'stopped';
      return h('div', { class: 'stage' }, star8(bad ? '#b3261e' : done ? '#1d6b3f' : here && busy ? '#9a6b00' : '#8a90a3', bad ? '×' : done ? '✓' : here && busy ? '…' : ''), h('b', {}, NAMES[k][0]), NAMES[k][1]);
    })),
    h('div', { class: 'g2' }, box(T('Pods on the server', 'Pods sur le serveur'), h('div', { class: 'row' }, st.pods.map(p => h('div', { class: 'card' + (p.ready ? ' on' : '') }, h('b', {}, `v${p.v}`), pill(p.ready ? T('Ready', 'Prêt') : T('Starting', 'Démarrage'), p.ready ? 'ok' : 'wait')))),
      h('p', { class: 'row', style: 'margin-top:16px' }, h('span', { class: 'big', id: 'served' }, String(served)), T(`requests answered, 0 lost. ${readyPods(st)} pods ready, ${st.wanted} needed.`, `requêtes servies, 0 perdue. ${readyPods(st)} pods prêts, ${st.wanted} nécessaires.`))),
    box(T('What happened', 'Ce qui s’est passé'), h('ol', { class: 'log' }, st.log.map(l => h('li', {}, SAY(l.v)[l.code])))))];
};
const app = mount(view, { reset() { st = createState(); served = 0; } });
setInterval(() => { served += readyPods(st) * 7; const n = tick(st); if (n !== st) { st = n; app.draw(); } else document.getElementById('served').textContent = served; }, 900);
