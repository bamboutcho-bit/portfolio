/* Small shared base for every demo: safe DOM building, drawing, storage and language. */
const saved = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
export const fr = (saved() || navigator.language || 'en').startsWith('fr');
export const T = (en, french) => (fr ? french : en);
export const locale = fr ? 'fr-FR' : 'en-GB';
export const money = (cents, currency = 'EUR') => new Intl.NumberFormat(locale, { style: 'currency', currency }).format(cents / 100);

const fire = e => e.currentTarget._on[e.type]?.(e);
const build = ns => (tag, props, ...kids) => {
  const el = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === false || v === null || v === undefined) continue;
    if (k.startsWith('on')) { (el._on ??= {})[k.slice(2)] = v; el.addEventListener(k.slice(2), fire); }
    else if (!ns && (k === 'value' || k === 'checked' || k === 'selected')) { el[k] = v; (el._set ??= {})[k] = v; }
    else el.setAttribute(k, v === true ? '' : v);
  }
  // Text always goes in as text nodes, never as markup.
  el.append(...kids.flat(Infinity).filter(x => x !== null && x !== undefined && x !== false));
  return el;
};
export const h = build('');
export const s = build('http://www.w3.org/2000/svg');

export const btn = (label, onclick, props = {}) => h('button', { type: 'button', onclick, ...props }, label);
export const pick = (id, label, value, options, onpick) => h('label', { class: 'field', for: id }, label,
  h('select', { id, onchange: e => onpick(e.target.value) }, options.map(([v, text]) => h('option', { value: v, selected: String(v) === String(value) }, text))));
export const range = (id, label, value, min, max, step, onset) => h('label', { class: 'field', for: id }, label,
  h('input', { id, type: 'range', min, max, step, value, oninput: e => onset(+e.target.value) }));
export const tabs = (items, current, onpick) => h('div', { class: 'tabs', role: 'group' }, items.map(([id, label]) => btn(label, () => onpick(id), { 'aria-pressed': String(id === current) })));
export const box = (title, ...kids) => h('section', { class: 'box' }, title && h('h2', {}, title), ...kids);
export const table = (heads, rows) => h('div', { class: 'scroll', tabindex: 0 }, h('table', {}, h('thead', {}, h('tr', {}, heads.map(x => h('th', {}, x)))), h('tbody', {}, rows.map(r => h('tr', {}, r.map(c => h('td', {}, c)))))));
export const pill = (text, tone = '') => h('span', { class: 'pill ' + tone }, text);

export const store = (key, make) => {
  const name = 'demo:' + key;
  return {
    load() { try { return JSON.parse(localStorage.getItem(name)) || make(); } catch { return make(); } },
    save(v) { try { localStorage.setItem(name, JSON.stringify(v)); } catch { /* storage may be blocked */ } },
    clear() { try { localStorage.removeItem(name); } catch { /* storage may be blocked */ } return make(); }
  };
};

/* Updates the old elements to match the new ones instead of replacing them,
   so a slider keeps moving under the finger and an open list stays open. */
function patch(old, now) {
  if (old === now) return;
  if (old.nodeType !== now.nodeType || old.nodeName !== now.nodeName || old.id !== now.id) { old.replaceWith(now); return; }
  if (old.nodeType === 3) { if (old.data !== now.data) old.data = now.data; return; }
  for (const { name } of [...old.attributes]) if (!now.hasAttribute(name)) old.removeAttribute(name);
  for (const { name, value } of now.attributes) if (old.getAttribute(name) !== value) old.setAttribute(name, value);
  for (const type of Object.keys(now._on || {})) if (!old._on?.[type]) old.addEventListener(type, fire);
  old._on = now._on || {};
  if (!old.hasAttribute('data-keep')) patchAll(old, [...now.childNodes]);
  for (const k of Object.keys(now._set || {})) if (k !== 'selected' && old[k] !== now[k]) old[k] = now[k];
  if (old.nodeName === 'SELECT' && old.value !== now.value) old.value = now.value;
}
function patchAll(box, news) {
  const olds = [...box.childNodes];
  news.forEach((n, i) => (olds[i] ? patch(olds[i], n) : box.append(n)));
  olds.slice(news.length).forEach(n => n.remove());
}

/* Draws the page again after each change and puts the keyboard focus back where it was. */
export function mount(view, { reset } = {}) {
  const slug = document.documentElement.dataset.demo, p = PROJECTS.find(x => x.slug === slug), i = fr ? 1 : 0;
  const root = h('main', { id: 'app' }), said = h('p', { class: 'said', role: 'status' });
  document.documentElement.lang = fr ? 'fr' : 'en';
  document.title = `${p.name[i]}, ${T('demo', 'démo')}`;
  document.body.style.cssText = `--c:${p.c};--c2:${p.c2};--on:${p.on || '#fff'}`;
  const mark = h('span', { class: 'mark' }); mark.innerHTML = tile(p, PROJECTS.indexOf(p)); // our own static drawing
  document.body.prepend(h('header', {}, mark, h('div', {}, h('h1', {}, p.name[i]), h('p', {}, T('Demo with sample data. Everything stays in your browser.', 'Démo avec des données d’exemple. Tout reste dans votre navigateur.'))),
    reset && btn(T('Start again', 'Recommencer'), () => { reset(); draw(); })), root, said);
  const focusable = () => [...root.querySelectorAll('button,input,select,textarea,a,[tabindex]')];
  const draw = () => {
    const a = document.activeElement, at = root.contains(a) ? focusable().indexOf(a) : -1;
    patchAll(root, [view()].flat(Infinity).filter(Boolean));
    if (at >= 0 && !root.contains(document.activeElement)) focusable()[Math.min(at, focusable().length - 1)]?.focus({ preventScroll: true });
  };
  const say = text => { said.textContent = text; clearTimeout(say.t); say.t = setTimeout(() => { said.textContent = ''; }, 4500); };
  draw();
  if (parent !== window) new ResizeObserver(() => parent.postMessage({ demo: slug, height: Math.ceil(document.body.getBoundingClientRect().height) }, location.origin)).observe(document.body);
  return { draw, say };
}
