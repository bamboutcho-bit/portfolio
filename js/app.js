{
  const MAIL = 'hamzaoukhouyaxx@gmail.com';
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  // The claude.ai preview cannot download files, so the CV button shows on the real site only.
  const preview = /claude/.test(location.hostname) || !!self.claude;

  let L = (store.get('lang') || navigator.language || 'en').startsWith('fr') ? 1 : 0;
  let kind = 'all', tech = '', query = '', builds = [], repos = {}, homeY = 0, shown = null;
  const t = pair => pair[L];
  const has = (p, s) => p.stack.includes(s);
  const bySlug = s => PROJECTS.findIndex(p => p.slug === s);
  const vars = p => `--c:${p.c};--c2:${p.c2};--on:${p.on || '#fff'}`;
  const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const cv = () => preview ? '' : `<a class="btn line" href="cv/Hamza_Oukhouya_CV_${L ? 'FR' : 'EN'}.pdf" download>${t(UI.cv)}</a>`;

  const top = () => {
    $('#top').innerHTML = `<a class="me" href="#home">Hamza Oukhouya</a>
      <nav aria-label="${L ? 'Navigation principale' : 'Main'}">${UI.nav.map(([id, n]) => `<a href="#${id}">${t(n)}</a>`).join('')}</nav>
      <button id="lang" type="button" lang="${L ? 'en' : 'fr'}">${t(UI.switchTo)}</button>`;
    $('#skip').textContent = t(UI.skip);
    document.documentElement.lang = L ? 'fr' : 'en';
    $('#foot').innerHTML = `<p>Hamza Oukhouya, Salé</p><p><a href="https://www.linkedin.com/in/hamza-oukhouya">LinkedIn</a><a href="https://github.com/boutcha0">GitHub</a><a href="#home">${t(UI.top)}</a></p>`;
  };

  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const safe = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const words = PROJECTS.map(p => fold([p.slug, ...p.name, ...p.line, ...p.about, ...p.stack, ...p.built.flat()].join(' ')));
  const matches = p => { const w = words[PROJECTS.indexOf(p)]; return (!tech || has(p, tech)) && fold(query).split(/\s+/).every(x => w.includes(x)); };
  const picked = () => PROJECTS.filter(p => (kind === 'all' || p.kinds.includes(kind)) && matches(p));
  // The address keeps the search, so a filtered list can be shared.
  const address = () => { const q = new URLSearchParams(Object.entries({ q: query.trim(), tech, kind: kind === 'all' ? '' : kind }).filter(x => x[1])); return '#work' + (q.size ? '?' + q : ''); };
  const readAddress = text => { const q = new URLSearchParams(text); query = (q.get('q') || '').slice(0, 80); tech = PROJECTS.flatMap(p => p.stack).find(x => x === q.get('tech')) || ''; kind = Object.hasOwn(KINDS, q.get('kind') || '') ? q.get('kind') : 'all'; };
  const panels = () => {
    const list = picked(), all = list.length === PROJECTS.length;
    if (!list.length) return `<p class="none">${t(UI.none)} <button type="button" data-clear>${t(UI.clear).toLowerCase()}</button>.</p>`;
    return list.map(p => {
      const i = PROJECTS.indexOf(p), size = !all ? '' : i === 0 ? 'big' : p.slug === 'surf-club' ? 'wide' : '';
      return `<a class="panel ${size}" href="#${p.slug}" style="${vars(p)};view-transition-name:p-${p.slug}">
        <span class="mark">${tile(p, i)}</span><strong>${t(p.name)}</strong><span class="say">${t(p.line)}</span><small>${t(p.status)}${p.year ? ', ' + p.year : ''}</small></a>`;
    }).join('');
  };
  const filters = () => tech
    ? `<p class="using">${t(UI.using)} <b>${safe(tech)}</b> <button type="button" data-clear>${t(UI.clear)}</button></p>`
    : Object.entries(KINDS).map(([k, n]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${t(n)} <span>${PROJECTS.filter(p => (k === 'all' || p.kinds.includes(k)) && matches(p)).length}</span></button>`).join('');

  const contact = title => `<section id="contact" class="contact"><div class="in">
      <h2>${title}</h2><p>${t(UI.contactText)}</p>
      <p class="mail"><a href="mailto:${MAIL}">${MAIL}</a></p>
      <div class="acts"><button class="btn" id="copy" type="button">${t(UI.copy)}</button><a class="btn line" href="https://www.linkedin.com/in/hamza-oukhouya">LinkedIn</a><a class="btn line" href="https://github.com/boutcha0">GitHub</a>${cv()}</div>
      <p class="said" role="status" id="said"></p></div></section>`;

  // Results of the full versions come from data/builds.json, dates and code links from GitHub.
  const pulse = () => builds.length ? t(UI.pulse)(builds.length, builds.reduce((a, b) => a + b.tests.unit + b.tests.integration + b.tests.e2e, 0)) : '';
  const day = d => new Intl.DateTimeFormat(L ? 'fr' : 'en-GB', { dateStyle: 'long' }).format(new Date(d));
  const full = p => {
    const b = builds.find(x => x.slug === p.slug), own = repos['bamboutcho-bit/' + p.slug];
    return b ? `<section class="full"><h2>${t(UI.full)}</h2><p>${t(UI.fullText)}</p>
      <ul class="nums">${Object.entries(UI.tests).filter(([k]) => b.tests[k]).map(([k, n]) => `<li><b>${b.tests[k]}</b> ${t(n)}</li>`).join('')}</ul>
      ${own ? `<div class="acts"><a class="btn" href="https://github.com/bamboutcho-bit/${p.slug}">${t(UI.fullCode)}</a></div>` : ''}
      <div class="reel" tabindex="0" role="group" aria-label="${t(UI.full)}">${b.shots.map((s, k) => `<img src="${s.src}" width="${s.w}" height="${s.h}" loading="lazy" alt="${t(UI.shot)} ${k + 1}, ${t(p.name)}">`).join('')}</div></section>` : '';
  };
  const fresh = p => {
    const names = (p.links || []).map(x => x[1].match(/^https:\/\/github\.com\/([^/]+\/[^/]+)/)?.[1]).concat(builds.some(b => b.slug === p.slug) ? 'bamboutcho-bit/' + p.slug : []);
    const last = names.map(n => repos[n]).filter(Boolean).sort().pop();
    return last ? `<dt>${t(UI.updated)}</dt><dd>${day(last)}</dd>` : '';
  };
  const live = () => {
    const p = PROJECTS[bySlug(shown)], put = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
    if (p) { put('#full', full(p)); put('#fresh', fresh(p)); } else put('#pulse', pulse());
  };
  const load = async () => {
    try { const r = await fetch('data/builds.json'); if (r.ok) { builds = (await r.json()).filter(b => bySlug(b.slug) >= 0); live(); } } catch { /* the page works without it */ }
    try {
      const old = JSON.parse(sessionStorage.getItem('repos') || 'null');
      if (old && Date.now() - old.at < 36e5) repos = old.repos;
      else {
        for (const user of ['bamboutcho-bit', 'boutcha0']) {
          const r = await fetch(`https://api.github.com/users/${user}/repos?per_page=100`);
          if (r.ok) for (const x of await r.json()) repos[x.full_name] = x.pushed_at;
        }
        if (Object.keys(repos).length) sessionStorage.setItem('repos', JSON.stringify({ at: Date.now(), repos }));
      }
      live();
    } catch { /* GitHub is optional */ }
  };

  const home = () => `
    <section class="hero" id="home"><div class="words">
        <h1>Hamza Oukhouya</h1><p class="lead">${t(UI.intro)}</p><p>${t(UI.open)}</p>
        <div class="acts"><a class="btn" href="#work">${t(UI.see)}</a><a class="btn line" href="#contact">${t(UI.write)}</a>${cv()}</div></div>
      <div class="wall"><div class="stars">${PROJECTS.map((p, i) => `<a href="#${p.slug}" data-i="${i}" aria-label="${t(p.name)}" style="${vars(p)}">${tile(p, i)}</a>`).join('')}</div></div>
      <p class="cap" id="cap" aria-hidden="true">${t(UI.wall)}</p></section>
    <section class="work" id="work"><div class="in"><h2>${t(UI.work)}</h2><p>${t(UI.workText)}</p><p id="pulse">${pulse()}</p>
      <label class="find"><span>${t(UI.search)}</span><input id="find" type="search" autocomplete="off" maxlength="80" value="${safe(query)}"></label><p class="count" role="status" id="count"></p><div class="filters" id="filters">${filters()}</div></div><div class="panels" id="panels">${panels()}</div></section>
    <section class="hire"><div class="in"><h2>${t(UI.hire)}</h2><div class="three">${UI.hires.map(([h, x, s]) => `<div><h3>${t(h)}</h3><p>${t(x)}</p>${s ? `<a href="#${s}">${t(UI.example)}${arrow}</a>` : ''}</div>`).join('')}</div></div></section>
    <section class="path" id="path"><div class="in"><h2>${t(UI.path)}</h2>
      <ol>${JOBS.map(j => `<li><time>${t(j.when)}</time><div><h3>${t(j.what)}</h3><p class="at">${t(j.where)}</p><p>${t(j.text)}</p>${j.go ? `<a href="#${j.go}">${t(UI.example)}${arrow}</a>` : ''}</div></li>`).join('')}</ol>
      <div class="three"><div><h3>${t(UI.edu)}</h3>${UI.eduItems.map(e => `<p><b>${t(e[1])}</b><br>${t(e[2])}, ${t(e[0])}</p>`).join('')}</div>
        <div><h3>${t(UI.cert)}</h3><ul>${UI.certs.map(c => `<li>${t(c)}</li>`).join('')}</ul></div>
        <div><h3>${t(UI.lang)}</h3><dl>${UI.langs.map(([a, b]) => `<dt>${t(a)}</dt><dd>${t(b)}</dd>`).join('')}</dl></div></div></div></section>
    <section class="skills" id="skills"><div class="in"><h2>${t(UI.skills)}</h2><p>${t(UI.skillText)}</p>
      ${SKILLS.map(([g, xs]) => `<div class="row"><h3>${t(g)}</h3><p>${xs.map(x => Array.isArray(x) ? `<span>${t(x)}</span>` : PROJECTS.some(p => has(p, x)) ? `<button type="button" data-tech="${x}">${x}</button>` : `<span>${x}</span>`).join('')}</p></div>`).join('')}</div></section>
    ${contact(t(UI.contact))}`;

  const page = i => {
    const p = PROJECTS[i], n = PROJECTS.length, a = PROJECTS[(i + n - 1) % n], b = PROJECTS[(i + 1) % n];
    return `<article style="${vars(p)}">
      <div class="cover"><div class="words"><a class="back" href="#work">${arrow}${t(UI.back)}</a><h1 tabindex="-1">${t(p.name)}</h1><p class="lead">${t(p.line)}</p>
          <dl><div><dt>${t(UI.role)}</dt><dd>${t(p.role)}</dd></div><div><dt>${t(UI.status)}</dt><dd>${t(p.status)}</dd></div>${p.year ? `<div><dt>${t(UI.year)}</dt><dd>${p.year}</dd></div>` : ''}<div id="fresh">${fresh(p)}</div></dl>
          <div class="acts"><button class="btn" type="button" data-try>${t(UI.demo)}</button>${(p.links || []).map(([x, u]) => `<a class="btn line" href="${u}">${t(x)}</a>`).join('')}</div></div>
        <div class="rose">${rosette(p, i)}</div></div>
      <div class="in body"><p class="about">${t(p.about)}</p>
        ${p.nums ? `<ul class="nums">${p.nums.map(([v, x]) => `<li><b>${v}</b> ${t(x)}</li>`).join('')}</ul>` : ''}
        ${p.imgs ? `<div class="shots n${p.imgs.length}">${p.imgs.map(([f, x]) => `<figure><img src="img/${f}" width="1280" height="800" alt="${t(x)}"><figcaption>${t(x)}</figcaption></figure>`).join('')}</div>` : ''}
        <section class="try" id="demo"><h2>${t(UI.demo)}</h2><p>${t(UI.demoText)}</p>
          <div class="acts"><a class="btn" href="demos/${p.slug}/">${t(UI.demoOpen)}</a><a class="btn line" href="https://github.com/bamboutcho-bit/portfolio/tree/main/demos/${p.slug}">${t(UI.demoCode)}</a></div>
          <iframe src="demos/${p.slug}/" title="${t(UI.demo)}: ${t(p.name)}" loading="lazy"></iframe></section>
        <div id="full">${full(p)}</div>
        <section><h2>${t(UI.what)}</h2><ul class="built">${p.built.map(x => `<li>${t(x)}</li>`).join('')}</ul></section></div>
      <section class="how"><div class="in"><h2>${t(UI.how)}</h2><ol style="--n:${p.flow.length}">${p.flow.map(([x, d, fr], k) => `<li style="--k:${k}"><svg viewBox="-50 -50 100 100" aria-hidden="true">${poly(star(48), 'class="o"')}${poly(star(24, 22.5), 'class="i"')}</svg><div><b>${L && fr ? fr : x}</b><span>${t(d)}</span></div></li>`).join('')}</ol></div></section>
      <div class="in body"><section><h2>${t(UI.tools)}</h2><p class="stack">${p.stack.map(x => PROJECTS.filter(q => has(q, x)).length > 1 ? `<button type="button" data-tech="${x}">${x}</button>` : `<span>${x}</span>`).join('')}</p>${p.note ? `<p class="note">${t(p.note)}</p>` : ''}</section></div>
      <nav class="pn" aria-label="${t(UI.others)}">${[[a, UI.prev, 'prev'], [b, UI.next, 'next']].map(([q, w, r]) => `<a rel="${r}" href="#${q.slug}" style="${vars(q)}"><span>${tile(q, PROJECTS.indexOf(q))}</span><div><small>${t(w)}</small><strong>${t(q.name)}</strong></div></a>`).join('')}</nav>
      ${contact(t(UI.ask))}
      <nav class="dock" aria-label="${t(UI.others)}"><div>${PROJECTS.map((q, k) => `<a href="#${q.slug}" title="${t(q.name)}" aria-label="${t(q.name)}" ${k === i ? 'aria-current="page"' : ''}>${tile(q, k)}</a>`).join('')}</div></nav></article>`;
  };

  const swap = (draw, ready) => {
    if (!document.startViewTransition || calm.matches) { draw(); return; }
    const v = document.startViewTransition(draw);
    v.ready.catch(() => {}); v.finished.catch(() => {}).then(() => ready && ready());
  };
  const jump = id => { const el = document.getElementById(id); if (el) el.scrollIntoView(); else scrollTo(0, 0); };

  // Shows what the address asks for: a project page, or a place on the home page.
  const route = (from) => {
    const [id, rest] = (location.hash.slice(1) || 'home').split('?'), i = bySlug(id), was = shown, now = i >= 0 ? id : 'home';
    if (id === 'main') return;
    if (id === 'work' && rest !== undefined) { readAddress(rest); if (shown === 'home') relist(); }
    if (now === was && from !== 'force') { if (i < 0) jump(id); return; }
    if (was === 'home') homeY = scrollY;
    const star = was && (from instanceof Element) ? from.querySelector('svg') : null;
    if (star) { $$('.panel').forEach(x => x.style.viewTransitionName = 'none'); star.style.viewTransitionName = 'star'; }
    const draw = () => {
      shown = now;
      document.body.className = i >= 0 ? 'project' : 'home';
      $('#main').innerHTML = i >= 0 ? page(i) : home();
      if (i < 0) relist();
      document.title = i >= 0 ? `${t(PROJECTS[i].name)}, Hamza Oukhouya` : 'Hamza Oukhouya portfolio';
      const html = document.documentElement; html.style.scrollBehavior = 'auto';
      if (i >= 0) { if (from !== 'force') scrollTo(0, 0); if (star) $('.rose svg').style.viewTransitionName = 'star'; if (was && from !== 'force') $('h1').focus({ preventScroll: true }); const d = $('.dock div'), c = $('[aria-current]', d); d.scrollLeft = c.offsetLeft - d.clientWidth / 2 + c.offsetWidth / 2; }
      else if (from !== 'force') { if (was && id === 'work' && homeY > innerHeight * .6) scrollTo(0, homeY); else jump(id); }
      html.style.scrollBehavior = '';
    };
    if (was === null) draw(); else swap(draw, () => { const s = $('.rose svg'); if (s) s.style.viewTransitionName = ''; });
  };

  const relist = () => {
    $('#filters').innerHTML = filters(); $('#panels').innerHTML = panels();
    const f = $('#find'); if (f.value !== query) f.value = query;
    $('#count').textContent = query || tech || kind !== 'all' ? t(UI.found)(picked().length) : '';
    $$('.stars a').forEach(a => a.classList.toggle('dim', !picked().includes(PROJECTS[a.dataset.i])));
  };
  const keep = () => history.replaceState(null, '', address());
  const refilter = () => { keep(); swap(relist); };
  const go = (hash, from) => { if (location.hash === hash) { jump(hash.slice(1).split('?')[0]); return; } clicked = from; location.hash = hash; };
  let clicked = null;

  addEventListener('hashchange', () => { const c = clicked; clicked = null; route(c); });
  document.addEventListener('click', async e => {
    const a = e.target.closest('a[href^="#"]'), b = e.target.closest('button');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && a.hash !== '#main') { e.preventDefault(); go(a.hash, a); }
    if (!b) return;
    if (b.id === 'lang') { L = 1 - L; store.set('lang', L ? 'fr' : 'en'); const y = scrollY; top(); route('force'); scrollTo(0, y); $('#lang').focus({ preventScroll: true }); }
    if ('try' in b.dataset) jump('demo');
    if (b.dataset.kind) { kind = b.dataset.kind; refilter(); }
    if ('clear' in b.dataset) { tech = ''; kind = 'all'; query = ''; refilter(); $('#find').focus({ preventScroll: true }); }
    if (b.dataset.tech) {
      tech = b.dataset.tech; kind = 'all'; query = ''; homeY = 0;
      go(address());
    }
    if (b.id === 'copy') { try { await navigator.clipboard.writeText(MAIL); $('#said').textContent = t(UI.copied); } catch { getSelection().selectAllChildren($('.mail')); $('#said').textContent = t(UI.copyFail); } }
  });
  // Each demo tells this page how tall it is, so there is never a second scrollbar.
  addEventListener('message', e => {
    const f = $('.try iframe');
    if (f && e.origin === location.origin && e.source === f.contentWindow && Number.isFinite(e.data?.height)) f.style.height = Math.min(6000, Math.max(300, e.data.height)) + 'px';
  });
  const caption = e => { const s = e.target.closest?.('.stars a'), c = $('#cap'); if (c) c.textContent = s ? t(PROJECTS[s.dataset.i].name) + ' · ' + t(PROJECTS[s.dataset.i].status) : t(UI.wall); };
  document.addEventListener('input', e => { if (e.target.id === 'find') { query = e.target.value; keep(); relist(); } });
  // Stars turn as the pointer comes near, like a ripple through the wall.
  let frame = 0;
  const ripple = (x, y) => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => $$('.stars a').forEach(a => { const r = a.getBoundingClientRect(), d = Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2); a.style.setProperty('--r', Math.max(0, 1 - d / (r.width * 2.2)) * 60 + 'deg'); })); };
  const still = () => { cancelAnimationFrame(frame); $$('.stars a').forEach(a => a.style.removeProperty('--r')); };
  document.addEventListener('pointermove', e => { if (!calm.matches && e.target.closest?.('.wall')) ripple(e.clientX, e.clientY); });
  document.addEventListener('pointerout', e => { if (e.target.closest?.('.wall') && !e.relatedTarget?.closest?.('.wall')) still(); });
  document.addEventListener('pointerover', caption);
  document.addEventListener('focusin', caption);
  addEventListener('keydown', e => {
    if (shown === 'home' || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') go($('[rel=next]').hash);
    if (e.key === 'ArrowLeft') go($('[rel=prev]').hash);
    if (e.key === 'Escape') go('#work');
  });

  document.documentElement.style.setProperty('--wall', wall('#1a43c4', '#4f74e6'));
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  top(); route(); load();
}
