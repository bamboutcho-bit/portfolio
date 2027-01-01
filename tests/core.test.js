import test from 'node:test';
import assert from 'node:assert/strict';
import * as ops from '../demos/saas-platform/core.js';
import * as crm from '../demos/hr-crm/core.js';
import * as vibe from '../demos/vibestream/core.js';
import * as sec from '../demos/security-console/core.js';
import * as bus from '../demos/video-streaming/core.js';
import * as surf from '../demos/surf-club/core.js';
import * as game from '../demos/manager-game/core.js';
import * as trade from '../demos/trading-lab/core.js';
import * as orders from '../demos/order-microservices/core.js';
import * as market from '../demos/it-marketplace/core.js';
import * as pipe from '../demos/video-pipeline/core.js';
import * as shop from '../demos/online-shop/core.js';
import * as tasks from '../demos/realtime-tasks/core.js';
import * as video from '../demos/student-videos/core.js';
import * as pets from '../demos/pet-shop/core.js';
import * as flow from '../demos/commerce-crm/core.js';
const throws = (fn, code) => assert.throws(fn, { message: code });
const times = (n, fn, x) => { for (let i = 0; i < n; i++) x = fn(x); return x; };

const release = (s, flaw) => { s = ops.push(s, flaw); for (let i = 0; i < 40; i++) { s = ops.tick(s); assert.ok(ops.readyPods(s) >= s.wanted, 'never fewer ready pods than needed'); } return s; };
test('saas-platform: a good release replaces every pod without a gap', () => { const s = release(ops.createState(), 'none'); assert.equal(s.live, 2); assert.deepEqual(s.pods.map(p => [p.v, p.ready]), [[2, true], [2, true], [2, true]]); });
test('saas-platform: a bad release never replaces the live version', () => { for (const flaw of ['test', 'vulnerable', 'crash']) { const s = release(ops.createState(), flaw); assert.equal(s.run.status, 'stopped'); assert.equal(s.live, 1); assert.ok(s.pods.every(p => p.v === 1)); } });
test('saas-platform: rollback returns to the previous version', () => { const s = times(40, ops.tick, ops.rollback(release(ops.createState(), 'none'))); assert.equal(s.live, 1); assert.deepEqual(s.history, [1]); });

test('hr-crm: the three kinds of fee', () => { assert.equal(crm.fee({ kind: 'salary', salary: 4800000, rate: 18 }), 864000); assert.equal(crm.fee({ kind: 'flat', amount: 5 }), 5); assert.equal(crm.fee({ kind: 'daily', days: 3, amount: 100 }), 300); throws(() => crm.fee({ kind: 'flat', amount: 0 }), 'amount'); });
test('hr-crm: deposit and balance always add up', () => { for (const total of [1, 99, 33333, 864001]) for (const pct of [10, 30, 33]) { const p = crm.split(total, pct); assert.equal(p.deposit + p.balance, total); } });
test('hr-crm: invoice order, numbering and frozen percentage', () => {
  let s = crm.sample(2027); throws(() => crm.issue(s, 2, 'deposit', '2027-02-01'), 'unsigned'); s = crm.sign(s, 2); throws(() => crm.issue(s, 2, 'balance', '2027-02-01'), 'order');
  s = { ...s, depositPct: 50 }; s = crm.issue(s, 1, 'balance', '2027-02-02'); assert.equal(s.invoices.at(-1).pct, 30); throws(() => crm.issue(s, 1, 'balance', '2027-02-03'), 'twice');
  s = crm.issue(s, 2, 'deposit', '2028-01-01'); assert.deepEqual(s.invoices.map(i => i.number), ['F-2027-001', 'F-2027-002', 'F-2028-001']); });
test('hr-crm: anonymising keeps the accounts', () => { const s = crm.sample(), a = crm.anonymise(s, 1); assert.equal(a.clients[0].email, ''); assert.deepEqual(a.invoices, s.invoices); });

test('vibestream: a track is always composed the same way', () => { assert.deepEqual(vibe.compose(vibe.TRACKS[0]), vibe.compose(vibe.TRACKS[0])); assert.equal(vibe.compose(vibe.TRACKS[1]).length, vibe.STEPS); });
test('vibestream: queue rules', () => { const p = { ...vibe.createPlayer(), at: 3 }; assert.equal(vibe.next(p).at, 0); assert.equal(vibe.next({ ...p, repeat: 'one' }).at, 3); assert.equal(vibe.next({ ...p, repeat: 'off' }).ended, true); for (let i = 0; i < 20; i++) assert.notEqual(vibe.next({ ...p, shuffle: true }, () => i / 20).at, 3); });
test('vibestream: empty posts are refused', () => throws(() => vibe.addPost([], '   ', 1), 'empty'));

const rules = [{ pattern: '*.shop.example', effect: 'allow' }, { pattern: 'pay.shop.example', effect: 'deny' }];
test('security-console: deny wins and the default is no', () => { assert.equal(sec.check(rules, 'https://api.shop.example/x').allowed, true); assert.equal(sec.check(rules, 'PAY.shop.example').why, 'deny'); assert.equal(sec.check(rules, 'other.example').why, 'default'); assert.equal(sec.check(rules, '').why, 'invalid'); });
test('security-console: look-alike hosts are not in scope', () => { for (const x of ['api.shop.example.evil.test', 'evilshop.example', 'https://api.shop.example@evil.test/', 'apixshop.example']) assert.equal(sec.check(rules, x).allowed, false, x); });
test('security-console: secrets are removed', () => { const t = sec.redact('password=hunter2 Authorization: Bearer abc.def sent by a@b.example'); for (const x of ['hunter2', 'abc.def', 'a@b']) assert.ok(!t.includes(x), t); });
test('security-console: an unconfirmed finding cannot be reported', () => { const e = [{ area: 'a', type: 'opened', finding: 'F', title: 'T' }, { area: 'b', type: 'reported', finding: 'F' }]; assert.equal(sec.project(e).findings[0].status, 'candidate'); assert.equal(sec.project([e[0], { area: 'c', type: 'supported', finding: 'F' }, e[1]]).findings[0].status, 'reported'); assert.equal(sec.project(e, 0).findings.length, 0); });

test('video-streaming: a stopped service catches up and loses nothing', () => { const film = { title: 'A', genre: 'sf' }; let b = bus.toggle(bus.createBus(), 'stats'); b = times(3, x => bus.publish(x, 'playback.started', film), b); b = times(5, bus.step, b); assert.equal(bus.lag(b, 'stats'), 3); assert.equal(b.likes.sf, 3); b = times(5, bus.step, bus.toggle(b, 'stats')); assert.equal(b.views.A, 3); });
test('video-streaming: a film appears once, after encoding', () => { let b = bus.createBus(); b = bus.publish(b, 'film.uploaded', { title: 'A', genre: 'sf' }); b = bus.publish(b, 'film.uploaded', { title: 'A', genre: 'sf' }); assert.equal(b.films.length, 0); assert.equal(times(5, bus.step, b).films.length, 1); });

test('surf-club: reading the sea', () => { assert.equal(surf.rate({ height: 1, period: 11, wind: 8 }).level, 'beginner'); assert.equal(surf.rate({ height: 1, period: 11, wind: 8 }).score, 5); assert.equal(surf.rate({ height: 3, period: 12, wind: 8 }).level, 'expert'); assert.equal(surf.rate({ height: null, period: 1, wind: 1 }).level, 'unknown'); });
test('surf-club: group price and coaches', () => { assert.deepEqual(surf.booking({ adults: 7, children: 4, pack: 1 }), { people: 11, coaches: 3, price: 1650 }); throws(() => surf.booking({ adults: 0, children: 0, pack: 1 }), 'people'); });
test('surf-club: sea and wind are joined by hour', () => { const m = surf.merge({ hourly: { time: ['2027-01-01T10:00', '2027-01-01T12:00', '2027-01-01T23:00'], wave_height: [1, null, 1], wave_period: [9, 9, 9] } }, { hourly: { time: ['2027-01-01T10:00', '2027-01-01T12:00'], wind_speed_10m: [7, 7] } }); assert.deepEqual(m, [{ time: '2027-01-01T10:00', height: 1, period: 9, wind: 7 }]); });

test('manager-game: days, travel and tiredness', () => { const r = game.runDay(game.createWeek(), ['rehearse', 'interview', 'rest']); assert.equal(r.week.day, 2); assert.ok(r.notes.some(n => n.code === 'travel')); assert.ok(game.runDay({ ...game.createWeek(), energy: 5 }, ['record', 'rest', 'rest']).notes.some(n => n.code === 'tired')); throws(() => game.runDay(game.createWeek(), ['fly']), 'plan'); });
test('manager-game: judging and score', () => { assert.deepEqual([0, -70, 120, 300].map(game.judge), ['perfect', 'perfect', 'good', 'miss']); assert.deepEqual(game.chart(5), game.chart(5)); assert.equal(game.finish({ skill: 100, fans: 100, energy: 100 }, 1).show.rank, 'S'); assert.equal(game.finish(game.createWeek(), 0).show.rank, 'C'); });

test('trading-lab: no look into the future', () => { const xs = trade.prices(3, 400), ys = [...xs]; ys[300] *= 2; const p = { fast: 5, slow: 20 }; assert.deepEqual(trade.backtest(xs, p).equity.slice(0, 300), trade.backtest(ys, p).equity.slice(0, 300)); });
test('trading-lab: costs always reduce the result', () => { const xs = trade.prices(11), p = { fast: 8, slow: 30 }; assert.ok(trade.backtest(xs, { ...p, cost: 0.003 }).total < trade.backtest(xs, { ...p, cost: 0 }).total); assert.equal(trade.backtest(Array(200).fill(100), p).trades, 0); throws(() => trade.backtest(xs, { fast: 9, slow: 9 }), 'periods'); });
test('trading-lab: too few trades is never a pass', () => assert.equal(trade.exam(trade.prices(1, 200), { fast: 40, slow: 100 }).passed, false));

test('order-microservices: the breaker opens, waits, tries once and closes', () => { let s = { ...orders.createShop(), health: 'down' }; s = times(3, x => orders.order(x, 0), s); assert.equal(s.breaker.state, 'open'); s = orders.order(s, 100); assert.equal(s.orders[0].status, 'rejected'); assert.ok(!s.orders[0].spans.some(x => x.name === 'stock')); s = orders.order(s, orders.COOLDOWN); assert.equal(s.orders[0].status, 'failed'); assert.equal(s.breaker.state, 'open'); s = orders.order({ ...s, health: 'up' }, orders.COOLDOWN * 2); assert.equal(s.orders[0].status, 'placed'); assert.equal(s.breaker.state, 'closed'); });
test('order-microservices: only placed orders use stock and notify', () => { let s = orders.order({ ...orders.createShop(), stock: 1 }, 0); s = orders.order(s, 0); assert.equal(s.orders[0].status, 'soldout'); assert.equal(s.stock, 0); s = times(3, orders.notify, s); assert.deepEqual(s.notified, [1]); });

test('it-marketplace: search ignores accents and works in three languages', () => { const ids = q => market.search(market.LISTINGS, { q }).map(x => x.id); assert.deepEqual(ids('ecran'), ['screen']); assert.ok(ids('memoire').includes('ram')); assert.ok(ids('اداة').length === 0 && ids('لاسلكيه').includes('mouse')); assert.ok(market.search(market.LISTINGS, { stock: true }).every(x => x.stock)); });
test('it-marketplace: stock and repair steps', () => { throws(() => market.buy(market.LISTINGS, 'screen'), 'stock'); throws(() => market.advance({ status: 'open' }), 'price'); const r = times(3, market.advance, market.advance({ status: 'open' }, { price: 350 })); assert.deepEqual(r, { status: 'done', price: 350 }); throws(() => market.advance(r), 'finished'); });

const sourced = () => { const p = pipe.createProject(); return { ...p, facts: p.facts.map(f => ({ ...f, source: 's' })) }; };
test('video-pipeline: editing the script cancels its approval', () => { let p = ['research', 'script', 'approval'].reduce(pipe.run, sourced()); assert.equal(pipe.status(p, 'approval'), 'fresh'); p = { ...p, edit: 'new' }; assert.equal(pipe.status(p, 'approval'), 'stale'); p = pipe.run(p, 'script'); assert.equal(pipe.status(p, 'research'), 'fresh'); assert.equal(pipe.status(p, 'approval'), 'stale'); });
test('video-pipeline: sources, budget and no double work', () => { let p = ['research', 'script'].reduce(pipe.run, pipe.createProject()); throws(() => pipe.run(p, 'approval'), 'unsourced'); p = pipe.STAGES.reduce(pipe.run, sourced()); assert.equal(p.spent, 4); assert.equal(pipe.run(p, 'render'), p); p = ['script', 'approval'].reduce(pipe.run, { ...p, edit: 'x' }); throws(() => pipe.run(p, 'render'), 'budget'); throws(() => pipe.run(pipe.createProject(), 'render'), 'blocked'); });

const pay = { email: 'a@b.example', accepted: true, key: 'k' };
test('online-shop: a declined card changes nothing', () => { const s = shop.setCount(shop.createShop(), 'rug', 1); throws(() => shop.checkout(s, { ...pay, accepted: false }), 'declined'); throws(() => shop.checkout(s, { ...pay, email: 'x' }), 'email'); throws(() => shop.checkout(shop.createShop(), pay), 'empty'); });
test('online-shop: paying twice creates one order', () => { const s = shop.checkout(shop.setCount(shop.createShop(), 'rug', 9), pay); assert.equal(s.goods.find(g => g.id === 'rug').stock, 0); assert.equal(s.orders[0].total, 37800); assert.equal(shop.checkout(s, pay), s); });
test('online-shop: delivery and VAT', () => { assert.deepEqual(shop.totals([{ sum: 950 }]), { goods: 950, shipping: 690, total: 1640, vat: 273 }); assert.equal(shop.totals([{ sum: 10000 }]).shipping, 0); });

test('realtime-tasks: offline changes merge after reconnecting', () => { let s = tasks.createServer(), a = tasks.createDevice('a', s), b = tasks.createDevice('b', s); a = tasks.change({ ...a, online: false }, { type: 'add', title: 'one' }); b = tasks.change(b, { type: 'add', title: 'two' }); [s, a] = tasks.sync(s, a); [s, b] = tasks.sync(s, b); assert.equal(Object.keys(s.tasks).length, 1); [s, a] = tasks.sync(s, { ...a, online: true }); [s, b] = tasks.sync(s, b); assert.deepEqual(a.tasks, b.tasks); assert.equal(Object.keys(a.tasks).length, 2); assert.equal(b.news.length, 1); });
test('realtime-tasks: repeats do nothing and deleted tasks stay deleted', () => { const op = { id: 'x', from: 'a', type: 'add', task: 't', title: 'T' }; let s = tasks.receive(tasks.createServer(), op); assert.equal(tasks.receive(s, op), s); s = tasks.receive(s, { id: 'y', from: 'a', type: 'remove', task: 't' }); s = tasks.receive(s, { id: 'z', from: 'b', type: 'move', task: 't', status: 'completed' }); assert.deepEqual(s.tasks, {}); });

test('student-videos: every lesson passes its own checks', () => { for (const l of Object.values(video.LESSONS)) assert.ok(video.validate(l, 0).every(x => x.ok)); assert.equal(video.validate({ ...video.LESSONS.ohm, credits: 11 }, 10).find(x => x.rule === 'budget').ok, false); });
test('student-videos: scenes and mathematics', () => { const l = video.LESSONS.slope; assert.equal(video.sceneAt(l, 0).index, 0); assert.equal(video.sceneAt(l, 6).index, 1); assert.equal(video.sceneAt(l, 999).progress, 1); assert.ok(Math.abs(video.secant(x => x * x, 3, 1e-6) - 6) < 1e-4); assert.equal(video.current(6, 3), 2); });

test('pet-shop: a trainer is never booked twice', () => { const s = pets.createShop(); const wish = { day: 0, start: 630, service: 'recall', pet: 'Nala', from: 'app' }; throws(() => pets.book(s, wish), 'taken'); assert.equal(pets.book(s, { ...wish, service: 'groom' }).bookings.length, 2); assert.equal(pets.slots(s, 0, 'recall').find(x => x.start === 540).free, false); throws(() => pets.book(s, { ...wish, pet: ' ' }), 'pet'); throws(() => pets.book(s, { ...wish, start: 1050 }), 'time'); });
test('pet-shop: cancelling frees the time', () => assert.ok(pets.slots(pets.cancel(pets.createShop(), 1), 0, 'puppy').every(x => x.free)));

test('commerce-crm: rules run in order and can follow each other', () => { let s = flow.addRule(flow.createCrm(), { when: 'paid', iff: 'vip', then: 'send' }); s = flow.advance(flow.addOrder(s, 1, 25000), 103); assert.ok(s.customers[0].tags.includes('vip')); assert.equal(s.orders.find(o => o.id === 103).status, 'sent'); assert.deepEqual(s.log.map(l => l.then), ['send', 'vip', 'email']); });
test('commerce-crm: bad input is refused', () => { const s = flow.createCrm(); throws(() => flow.addOrder(s, 1, NaN), 'total'); throws(() => flow.addOrder(s, 9, 5), 'customer'); throws(() => flow.addRule(s, { when: 'paid', iff: 'any', then: 'email' }), 'same'); assert.equal(flow.sales(s), 54900); });
