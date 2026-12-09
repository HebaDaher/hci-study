/* Shared helpers: DOM, saved progress, the whiteboard player, reusable demo parts. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
};

const LESSONS = [];
const lesson = o => LESSONS.push(o);

function confetti() {
  if (CALM) return;
  const cols = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#f472b6', '#fb923c'];
  for (let i = 0; i < 50; i++) {
    const d = el(`<div style="position:fixed;top:-12px;left:${Math.random() * 100}vw;width:9px;height:14px;background:${cols[i % 6]};z-index:999;border-radius:2px;pointer-events:none;transition:transform ${1.6 + Math.random()}s cubic-bezier(.2,.6,.4,1),opacity 2.4s"></div>`);
    document.body.append(d); requestAnimationFrame(() => requestAnimationFrame(() => { d.style.transform = `translate(${(Math.random() - .5) * 200}px,${innerHeight + 40}px) rotate(${Math.random() * 720}deg)`; d.style.opacity = .2; })); setTimeout(() => d.remove(), 2700);
  }
}

/* One whiteboard. It plays by itself when you reach it; the student can play, step, reset or just touch it. */
class Stage {
  constructor(host, les) {
    this.les = les; this.timers = []; this.i = 0; this.playing = false; this.run = 0;
    this.root = el(`<div class="board anim"><span class="board-lbl">animation</span><div class="demo"></div><div class="hand-ptr" aria-hidden="true"><span>👆</span></div>
      <p class="hand say"></p><div class="ctl"><button class="btn go">▶ Play</button><button class="btn alt stp">⏭ Step</button><button class="btn alt re">↺ Reset</button></div></div>`);
    host.append(this.root);
    this.demo = $('.demo', this.root); this.p = $('.say', this.root); this.ptr = $('.hand-ptr', this.root); this.go = $('.go', this.root);
    this.go.onclick = () => this.playing ? this.pause() : this.play();
    $('.stp', this.root).onclick = () => { this.touched = true; this.pause(); if (this.i >= les.show.length) this.reset(); this.step(); };
    $('.re', this.root).onclick = () => { this.touched = true; this.pause(); this.reset(); };
    this.demo.addEventListener('pointerdown', e => { if (e.isTrusted) { this.touched = true; this.pause(); this.ptr.classList.remove('on'); this.unlit(); } }, true);
    this.reset();
  }
  t(fn, ms) { const id = setTimeout(fn, ms); this.timers.push(() => clearTimeout(id)); return id; }
  every(fn, ms) { const id = setInterval(fn, ms); this.timers.push(() => clearInterval(id)); return id; }
  clear() { this.timers.forEach(f => f()); this.timers = []; }
  say(h) { this.p.innerHTML = h; }
  unlit() { $$('.lit', this.demo).forEach(x => x.classList.remove('lit')); }
  reset() {
    this.run++; this.clear(); this.i = 0; this.demo.innerHTML = ''; this.ptr.classList.remove('on');
    const t = this.les.turn || 'Press Play, or try it yourself.'; this.say(t); this.les.build(this.demo, this); this.say(t);
  }
  pause() { this.playing = false; this.go.textContent = this.i && this.i < this.les.show.length ? '▶ Continue' : '▶ Play'; }
  async play(auto) {
    Stage.all.forEach(s => s !== this && s.playing && s.pause());
    this.auto = !!auto; this.seen = true; if (!auto) this.touched = true;
    if (this.i >= this.les.show.length || this.i === 0) this.reset();
    this.playing = true; this.go.textContent = '❚❚ Pause'; const run = this.run, token = this.tok = {};
    while (this.playing && token === this.tok && this.i < this.les.show.length && run === this.run) {
      const words = this.les.show[this.i][1].replace(/<[^>]+>/g, '').split(' ').length;
      await this.step(); await this.wait(Math.max(1500, words * 270));
    }
    if (run !== this.run || token !== this.tok) return;
    if (this.playing) { this.pause(); this.ptr.classList.remove('on'); this.unlit(); this.say('👉 <b>Your turn!</b> ' + (this.les.turn || 'Try every part yourself.')); Stage.next && Stage.next(); }
  }
  wait(ms) { return new Promise(r => setTimeout(r, window.FAST ? 5 : ms)); }
  async step() {
    const s = this.les.show[this.i++]; if (!s) return; const run = this.run;
    const [sel, text, act] = s; this.say(text); this.unlit();
    const target = sel && $(sel, this.demo);
    if (sel && !target && window.FAST) console.error('MISSING ' + this.les.id + ' ' + sel);
    if (!target) return;
    await this.moveTo(target); if (run !== this.run) return;
    if (act === false) { target.classList.add('lit'); return; }
    this.tap(); await this.wait(130); if (run !== this.run) return;
    if (typeof act === 'function') await act(target, this); else { target.dispatchEvent(new MouseEvent('click', { bubbles: true })); this.say(text); }
  }
  async moveTo(target, fx = .5, fy = .6) {
    for (let p = target.parentElement; p && p !== this.root; p = p.parentElement) {
      if (p.matches('.wrapx,.lst') && (p.scrollWidth > p.clientWidth + 2 || p.scrollHeight > p.clientHeight + 2)) { const a = p.getBoundingClientRect(), b = target.getBoundingClientRect(); if (b.left < a.left || b.right > a.right) p.scrollLeft += b.left + b.width / 2 - a.left - a.width / 2; if (b.top < a.top || b.bottom > a.bottom) p.scrollTop += b.top + b.height / 2 - a.top - a.height / 2; }
    }
    if (!this.auto && !window.FAST) { const b = target.getBoundingClientRect(); if (b.top < 120) scrollBy({ top: b.top - 160, behavior: 'smooth' }); else if (b.bottom > innerHeight - 130) scrollBy({ top: b.bottom - innerHeight + 190, behavior: 'smooth' }); }
    const a = this.root.getBoundingClientRect(), b = target.getBoundingClientRect();
    this.x = b.left - a.left + Math.min(b.width * fx, b.width - 4); this.y = b.top - a.top + b.height * fy;
    this.ptr.classList.add('on'); this.ptr.style.transform = `translate(${this.x - 15}px,${this.y}px)`;
    await this.wait(CALM ? 60 : 640);
  }
  tap() {
    this.ptr.classList.remove('tap'); void this.ptr.offsetWidth; this.ptr.classList.add('tap');
    const p = el('<i class="ping"></i>'); p.style.left = this.x + 'px'; p.style.top = this.y + 'px'; this.root.append(p); setTimeout(() => p.remove(), 560);
  }
}
Stage.all = [];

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
/* Script helper: sort one named card. */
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
  const s = el(`<div class="wrapx"><svg class="gsvg" viewBox="0 0 ${o.W || 700} ${o.H || 300}" style="${o.min ? `min-width:${o.min}px` : ''}"><defs><marker id="${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#64748b"/></marker></defs>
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
