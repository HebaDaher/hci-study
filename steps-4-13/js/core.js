/* Shared helpers: DOM, saved progress, Pico the cursor, reusable demo parts. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

const KEY = 'hci-steps-4-13';
const Store = {
  d: { done: {}, known: {}, best: {}, last: '' },
  load() { try { Object.assign(this.d, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode */ } },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { /* private mode */ } }
};
Store.load();

const LESSONS = [];
const lesson = o => LESSONS.push(o);

const PICO = `<svg viewBox="0 0 34 42" aria-hidden="true"><path d="M3 2 L3 33 L11 26 L17 39 L23 36 L17.5 24 L29 23 Z" fill="#ffd43b" stroke="#16213e" stroke-width="2.6" stroke-linejoin="round"/><circle cx="9" cy="17" r="2.1" fill="#16213e"/><circle cx="16" cy="19" r="2.1" fill="#16213e"/><path d="M9 22.5 q3 2.6 5.5 .6" fill="none" stroke="#16213e" stroke-width="1.8" stroke-linecap="round"/></svg>`;

function confetti(from) {
  if (CALM) return;
  const r = from ? from.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const cols = ['#1f5eea', '#7a3fe0', '#0a7a55', '#ffd43b', '#c22566', '#e8681f'];
  for (let i = 0; i < 26; i++) {
    const c = el('<i class="conf"></i>');
    c.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${cols[i % 6]};--x:${(Math.random() - .5) * 420}px;--y:${(Math.random() - .65) * 340}px`;
    document.body.append(c); setTimeout(() => c.remove(), 1150);
  }
}

/* The stage runs one demo. "Show me" lets Pico perform it; then the student plays. */
class Stage {
  constructor(host, les) {
    this.les = les; this.timers = []; this.i = 0; this.playing = false; this.run = 0;
    this.root = el(`<section class="stage" aria-label="Interactive demo"><div class="demo"></div><div class="pico">${PICO}</div>
      <div class="capt"><p aria-live="polite"></p><button class="go">Show me</button><button class="st">Step</button><button class="re">Reset</button></div></section>`);
    host.append(this.root);
    this.demo = $('.demo', this.root); this.p = $('.capt p', this.root); this.pico = $('.pico', this.root); this.go = $('.go', this.root);
    this.go.onclick = () => this.playing ? this.pause() : this.play();
    $('.st', this.root).onclick = () => { this.pause(); if (this.i >= les.show.length) this.reset(); this.step(); };
    $('.re', this.root).onclick = () => { this.pause(); this.reset(); };
    this.demo.addEventListener('pointerdown', e => { if (e.isTrusted) { this.pause(); this.pico.classList.remove('on'); $$('.lit', this.demo).forEach(x => x.classList.remove('lit')); } }, true);
    this.reset();
  }
  t(fn, ms) { const id = setTimeout(fn, ms); this.timers.push(() => clearTimeout(id)); return id; }
  every(fn, ms) { const id = setInterval(fn, ms); this.timers.push(() => clearInterval(id)); return id; }
  onStop(fn) { this.timers.push(fn); }
  clear() { this.timers.forEach(f => f()); this.timers = []; }
  say(h) { this.p.innerHTML = h; }
  reset() {
    this.run++; this.clear(); this.i = 0; this.demo.innerHTML = ''; this.pico.classList.remove('on');
    this.say(this.les.turn || 'Press <b>Show me</b> and Pico will demonstrate, or just try it yourself.');
    this.les.build(this.demo, this);
  }
  destroy() { this.pause(); this.run++; this.clear(); }
  pause() { this.playing = false; this.go.textContent = this.i && this.i < this.les.show.length ? 'Continue' : 'Show me'; }
  async play() {
    if (this.i >= this.les.show.length || this.i === 0) this.reset();
    this.playing = true; this.go.textContent = 'Pause'; const run = this.run;
    while (this.playing && this.i < this.les.show.length && run === this.run) {
      const words = this.p && this.les.show[this.i][1].replace(/<[^>]+>/g, '').split(' ').length;
      await this.step(); await this.wait(Math.max(1500, words * 270));
    }
    if (run !== this.run) return;
    if (this.playing) { this.playing = false; this.go.textContent = 'Show me'; this.pico.classList.remove('on'); $$('.lit', this.demo).forEach(x => x.classList.remove('lit')); this.say('<b>Your turn.</b> ' + (this.les.turn || 'Try every part yourself.')); }
  }
  wait(ms) { return new Promise(r => setTimeout(r, window.FAST ? 5 : ms)); }
  async step() {
    const s = this.les.show[this.i++]; if (!s) return; const run = this.run;
    const [sel, text, act] = s; this.say(text);
    $$('.lit', this.demo).forEach(x => x.classList.remove('lit'));
    const target = sel && $(sel, this.demo);
    if (sel && !target && window.FAST) console.error('MISSING ' + this.les.id + ' ' + sel);
    if (target) {
      await this.moveTo(target); if (run !== this.run) return;
      if (act === false) target.classList.add('lit');
      else { this.tap(target); await this.wait(130); if (run !== this.run) return; if (typeof act === 'function') await act(target, this); else { target.dispatchEvent(new MouseEvent('click', { bubbles: true })); this.say(text); } }
    } else if (typeof act === 'function') await act(this.demo, this);
  }
  async moveTo(target, fx = .5, fy = .55) {
    target.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' });
    const a = this.root.getBoundingClientRect(), b = target.getBoundingClientRect();
    if (b.top < 60) scrollBy(0, b.top - 90);
    this.x = b.left - a.left + b.width * fx; this.y = b.top - a.top + b.height * fy;
    this.pico.classList.add('on'); this.pico.style.transform = `translate(${this.x}px,${this.y}px)`;
    await this.wait(CALM ? 60 : 660);
  }
  tap() {
    this.pico.classList.remove('tap'); void this.pico.offsetWidth; this.pico.classList.add('tap');
    const p = el('<i class="ping"></i>'); p.style.left = this.x + 'px'; p.style.top = this.y + 'px'; this.root.append(p); setTimeout(() => p.remove(), 560);
  }
}

/* Multiple-choice question. Data puts the right answer first; it is shuffled here. */
function mcq(host, q, after) {
  const [text, opts, why] = q; let tries = 0;
  const box = el(`<div><p class="q">${text}</p><div class="opts"></div><p class="why" aria-live="polite"></p></div>`);
  shuffle(opts.map((t, i) => [t, i])).forEach(([t, i]) => {
    const b = el(`<button class="opt">${t}</button>`);
    if (i === 0) b.dataset.right = 1;
    b.onclick = () => {
      if (i === 0) { b.classList.add('ok'); $$('.opt', box).forEach(x => x.disabled = true); $('.why', box).innerHTML = '<b>Correct.</b> ' + why; after && after(tries === 0, b); }
      else { tries++; b.classList.add('no'); b.disabled = true; $('.why', box).textContent = 'Not that one. Look at the demo again and try another.'; if (box.oneTry) { $$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.right) x.classList.add('ok'); }); $('.why', box).innerHTML = '<b>The answer is marked in green.</b> ' + why; after && after(false, b); } }
    };
    $('.opts', box).append(b);
  });
  host.append(box); return box;
}

/* Tap a chip, then tap the box it belongs to. */
function sorter(host, items, bins, api, opt = {}) {
  let sel = null, left = items.length, miss = 0;
  const pool = el('<div class="chips pool"></div>'), grid = el(`<div class="bins" ${bins.length === 6 ? 'style="grid-template-columns:repeat(auto-fit,minmax(min(220px,44%),1fr))"' : ''}></div>`);
  bins.forEach(([k, label, sub]) => { const b = el(`<div class="bin" role="button" tabindex="0" data-k="${k}"><h4>${label}</h4>${sub ? `<p class="muted" style="font-size:15px;line-height:1.3;margin-bottom:6px">${sub}</p>` : ''}<div class="chips"></div></div>`); grid.append(b); });
  (opt.keep ? items : shuffle(items)).forEach(([name, k, why]) => {
    const c = el(`<button class="chip" data-k="${k}" data-n="${name}">${name}</button>`);
    c.onclick = e => { if (c.classList.contains('good')) return; e.stopPropagation(); $$('.sel', pool).forEach(x => x.classList.remove('sel')); sel = c; c.classList.add('sel'); api.say(`<b>${name}</b>: which box does it belong in?`); };
    c.why = why; pool.append(c);
  });
  const drop = b => {
    if (!sel) { if (left) api.say('Pick a card first, then the box.'); return; }
    if (sel.dataset.k === b.dataset.k) {
      sel.classList.remove('sel'); sel.classList.add('good', 'pop'); $('.chips', b).append(sel); left--;
      api.say(left ? `Yes. ${sel.why || ''}` : `<b>All sorted</b> with ${miss} ${miss === 1 ? 'mistake' : 'mistakes'}. ${sel.why || ''}`); if (!left) confetti(b); sel = null;
    } else { miss++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); api.say(`Not there. ${opt.hint || 'Try another box.'}`); }
  };
  $$('.bin', grid).forEach(b => { b.onclick = () => drop(b); b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { if (e.target === b) { e.preventDefault(); drop(b); } } }; });
  host.append(pool, grid);
}
/* Script helper: Pico sorts one named card. */
const sortStep = (name, k, text) => ['.pool .chip[data-n="' + name + '"]', text, async (c, api) => { c.click(); api.say(text); const b = $(`.bin[data-k="${k}"]`, api.demo); await api.moveTo(b); api.tap(); b.click(); api.say(text); }];

/* Tab strip inside a demo. */
function tabbed(host, api, tabs) {
  const seg = el('<div class="seg" role="tablist" style="margin-bottom:14px"></div>'), body = el('<div class="tb"></div>');
  tabs.forEach(([name, fn], i) => {
    const b = el(`<button role="tab" data-t="${i}">${name}</button>`);
    b.onclick = () => { $$('button', seg).forEach(x => x.setAttribute('aria-selected', x === b)); body.innerHTML = ''; fn(body, api); };
    seg.append(b);
  });
  host.append(seg, body); const keep = api.p.innerHTML; $('button', seg).click(); api.say(keep);
}

/* Node graph. nodes: {id:[x,y,label]}, edges: [from,to,bend] */
function graph(host, o) {
  const w = o.w || 104, hh = o.h || 38, N = o.nodes, uid = 'a' + Math.random().toString(36).slice(2, 7);
  const edge = ([a, b, bend = 0, both]) => {
    const [x1, y1] = N[a], [x2, y2] = N[b];
    const hw = i => (N[i][3] || w) / 2 + 3, hh2 = i => (N[i][4] || hh) / 2 + 3;
    const mx = (x1 + x2) / 2 + bend * (y2 - y1) / 100, my = (y1 + y2) / 2 - bend * (x2 - x1) / 100;
    const clip = (i, x, y, tx, ty) => { const dx = tx - x, dy = ty - y; let s; if (o.round) s = 1 / Math.hypot(dx / hw(i), dy / hh2(i)); else s = Math.min(Math.abs(hw(i) / (dx || 1e-6)), Math.abs(hh2(i) / (dy || 1e-6))); return [x + dx * s, y + dy * s]; };
    const p = clip(a, x1, y1, mx, my), q = clip(b, x2, y2, mx, my);
    return `<path class="e" data-e="${a}-${b}" d="M${p} Q${mx} ${my} ${q}" ${o.plain ? '' : `marker-end="url(#${uid})"`} ${both ? `marker-start="url(#${uid})"` : ''}/>`;
  };
  const s = el(`<div class="wrapx"><svg class="gsvg" viewBox="0 0 ${o.W || 700} ${o.H || 300}" style="${o.min ? `min-width:${o.min}px` : ''}"><defs><marker id="${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#48557a"/></marker></defs>
    ${o.edges.map(edge).join('')}${Object.entries(N).map(([id, [x, y, lab, nw = w, nh = hh]]) => {
      const lines = String(lab).split('|');
      return `<g class="n" data-n="${id}" tabindex="0" role="button" aria-label="${lines.join(' ')}">${o.round ? `<ellipse cx="${x}" cy="${y}" rx="${nw / 2}" ry="${nh / 2}"/>` : `<rect x="${x - nw / 2}" y="${y - nh / 2}" width="${nw}" height="${nh}" rx="5"/>`}${lines.map((l, i) => `<text x="${x}" y="${y + (i - (lines.length - 1) / 2) * 18}">${l}</text>`).join('')}</g>`;
    }).join('')}</svg></div>`);
  const api = {
    node: id => $(`.n[data-n="${id}"]`, s), edge: (a, b) => $(`.e[data-e="${a}-${b}"]`, s),
    cur(id) { $$('.n.cur', s).forEach(x => { x.classList.remove('cur'); x.classList.add('seen'); }); const n = api.node(id); n && n.classList.add('cur'); api.at = id; if (n && s.scrollWidth > s.clientWidth) { const a = s.getBoundingClientRect(), b = n.getBoundingClientRect(); s.scrollLeft += b.left + b.width / 2 - a.left - a.width / 2; } },
    hot(a, b) { $$('.e.hot', s).forEach(x => x.classList.remove('hot')); const e = api.edge(a, b); e && e.classList.add('hot'); },
    clear() { $$('.cur,.seen,.hot', s).forEach(x => x.classList.remove('cur', 'seen', 'hot')); }, el: s
  };
  $$('.n', s).forEach(n => { const f = () => o.click && o.click(n.dataset.n, api); n.addEventListener('click', f); n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
  host.append(s); return api;
}

/* Small window used inside demos */
const mw = (title, body, o = {}) => `<div class="mw ${o.cls || ''}" style="${o.style || ''}"><div class="mt"><span>${title}</span>${o.x ? '<button class="x" aria-label="Close">x</button>' : ''}</div><div class="mb">${body}</div></div>`;
/* Set a range or text input from a script */
const setVal = (i, v) => { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); };
async function glide(i, to, api, ms = 900) { const from = +i.value, n = window.FAST ? 2 : 18; for (let k = 1; k <= n; k++) { setVal(i, Math.round(from + (to - from) * k / n)); await api.wait(ms / n); } }
