/* Builds the page: tabs, lessons, games, memory tricks, flashcards, quiz */
const SEC = {
  m4: { tab: '🧭 Step 4 · Menus', short: 'Step 4', title: 'Step 4 — Develop System Menus &amp; Navigation', sub: 'Slides 1–27. Big idea: <b>a good menu follows the user’s task</b>, not the program. You learn how to organise menus, which kind of menu to choose, and how experts move fast.' },
  s57: { tab: '🪟 Steps 5–7 · Controls', short: 'Steps 5–7', title: 'Steps 5, 6, 7 — Windows, Device Controls, Screen Controls', sub: 'Slides 28–48. Big idea: <b>choose the right window, the right device and the right control</b> for each job. Every control below really works, so touch everything.' },
  s813: { tab: '🎨 Steps 8–13 · Look', short: 'Steps 8–13', title: 'Steps 8 to 13 — Text, Feedback, World, Icons, Colors, Layout', sub: 'Slides 49–54. Big idea: <b>the screen now has everything it needs, so make it clear, friendly and tidy</b>. There is one slide per step, so learn each short list.' },
  ch6: { tab: '🛠️ Ch 6 · Software Tools', short: 'Ch 6', title: 'Chapter 6 — Software Tools', sub: 'Chapter 6 deck, slides 1–11. Big idea: <b>model it, build it, evaluate it</b>. First what is under your program, then the tools for each job.' }
};
const TITLES = {
  A: ['Title: Step 4 to 13', 'Step 4: seven topics', 'Task-related organization', 'Five menu structures', 'Linear structure', 'Contextual structure', 'Single menus', 'Drop-down example', 'Edit menu example', 'Cascade, download box', 'Boot menu example', 'Pull-down, pop-up, toolbar', 'Pull-down and cascading', 'Tool bars', 'Pop-up menus', 'Dialogue box', 'Iconic menus', 'Sliders', 'Two-dimensional menus', 'Grocery shop', 'Map of Europe', 'Key-driven interface', 'Common GUI terms', 'Menu 1 to Menu 10', 'Hierarchical menus', 'Networked menus', 'Nested list example', 'Window styles', 'Tiled windows', 'Overlapping windows', 'Cascading windows', 'Primary and secondary', 'Dialog boxes', 'Pop-up windows', 'Step 6: device controls', 'Step 7: six families', 'Button', 'Text entry', 'Radio, check, palette', 'List, drop-down, pop-up', 'Spin and combo boxes', 'Drop-down combo box', 'Other controls', 'Other controls (again)', 'Slider parts', 'Tabs', 'Date-picker', 'Tree view, scroll bar', 'Step 8: messages', 'Step 9: feedback', 'Step 10: international', 'Step 11: icons', 'Step 12: colors', 'Step 13: layout'],
  B: ['Title: Software Tools', 'Layered architecture', 'User, UI, application', 'Types of software', 'Event-driven programs', 'Chapter 6 topics', 'Model, build, evaluate', 'Interaction design model', 'Modeling tools, UML', 'Six criteria', 'NetBeans and .NET']
};
const ORDER = Object.keys(TOPICS), les = id => LESSONS.find(l => l.id === id);
const slideOwner = {};
ORDER.forEach(id => les(id).notes.forEach(s => { slideOwner[s] = slideOwner[s] || id; }));
const slideText = id => {
  const n = les(id).notes.map(s => +s.slice(1)), g = [];
  n.forEach(x => { const l = g[g.length - 1]; if (l && x === l[1] + 1) l[1] = x; else g.push([x, x]); });
  return 'slide' + (n.length > 1 ? 's' : '') + ' ' + g.map(([a, b]) => a === b ? a : `${a}–${b}`).join(', ');
};
const strip = s => s.replace(/<[^>]+>/g, '');

/* ---------- page skeleton ---------- */
const TABS = [['home', '🏠 Start'], ...Object.entries(SEC).map(([k, s]) => [k, s.tab]), ['tricks', '🧠 Memory Tricks'], ['games', '🎮 Games'], ['cards', '🃏 Flashcards'], ['quiz', '✅ Quiz']];
$('#tabs').innerHTML = TABS.map(([k, t]) => `<button class="tab" data-sec="${k}">${t}</button>`).join('');
const filt = (id, extra = '') => `<div class="fc-filter"><div class="seg" id="${id}"><button class="on" data-f="all">All</button>${extra}${Object.entries(SEC).map(([k, s]) => `<button data-f="${k}">${s.short}</button>`).join('')}</div></div>`;

function hookHtml(id) {
  const h = les(id).hook, t = TOPICS[id], letters = h.list.every(x => x[0].length < 3) && /^[A-Z]{1,2} /.test(t.code);
  return `<div class="big">${t.code}</div><p>“${h.line}”${letters ? ' — ' + h.list.map(x => x[1]).join(', ') + '.' : ''}</p>${letters ? '' : `<ul>${h.list.map(([a, b]) => `<li><b>${a}</b>: ${b}</li>`).join('')}</ul>`}${h.tip ? `<p>${h.tip}</p>` : ''}`;
}
const topicHtml = id => {
  const t = TOPICS[id];
  return `<div class="topic reveal" id="${id}">
  <div class="topic-head"><span class="topic-num">${t.num}</span><h2>${t.title}</h2><span class="slide-ref">${slideText(id)}</span></div>
  <div class="oneliner"><b>In one line:</b> ${t.one}</div>${t.body}${picsHtml(id)}<div class="host"></div>
  <div class="more"><span class="lbl">More examples</span><ul>${t.more.map(x => `<li>${x}</li>`).join('')}</ul></div>
  <div class="more use"><span class="lbl">🎬 Use case</span><p>${t.use}</p></div>
  <div class="exam"><span class="lbl">Exam tip</span> ${t.exam}</div><div class="gamehost"></div>
  <div class="hook"><span class="lbl">Memory hook</span>${hookHtml(id)}</div>
  <div class="mark"><button data-t="${id}">Mark as learned</button></div><button class="replay">🔁 Replay</button></div>`;
};
const XP = `<div class="xp"><span style="font-size:28px" class="floaty">🎮</span><div style="flex:1;min-width:200px"><div style="font-size:13px;color:var(--text2)">Game mode — every topic below has a mini-game. Win them all!</div><div class="meter"><div class="fill"></div></div></div><div style="text-align:right"><b style="font-size:18px"></b><div class="rank" style="font-size:12px;color:var(--yellow)"></div></div></div>`;
const HOMECARDS = [
  ['m4', '🧭', 'Step 4 · Menus &amp; Navigation', 'Slides 1–27: organising menus, structures, radio and check boxes, pull-down, pop-up, toolbars, sliders, 2D menus, shortcuts, hierarchical and networked menus.'],
  ['s57', '🪟', 'Steps 5–7 · Windows &amp; Controls', 'Slides 28–48: tiled, overlapping, cascading; primary and secondary windows; device controls; buttons, text boxes, lists, combo boxes, tabs, trees.'],
  ['s813', '🎨', 'Steps 8–13 · Text to Layout', 'Slides 49–54: clear messages, feedback, internationalization, icons, colors, amount of information.'],
  ['ch6', '🛠️', 'Chapter 6 · Software Tools', 'All 11 slides: layers, types of software, event-driven programs, design model, UML, six criteria, NetBeans vs .NET.'],
  ['tricks', '🧠', 'Memory Tricks', 'Every list as a short code + silly sentence, with self-test mode.'],
  ['games', '🎮', 'Games', 'Two 60-second races: name the control, pick the right control.'],
  ['cards', '🃏', 'Flashcards', 'Flip cards, filter by chapter.'],
  ['quiz', '✅', 'Quiz', 'Exam-style questions and case scenarios with an explanation after every answer.']];
const STEPS13 = [[4, 'Menus &amp; navigation', 'roadmap'], [5, 'Kinds of windows', 'styles'], [6, 'Device-based controls', 'device'], [7, 'Screen-based controls', 'families'], [8, 'Clear text &amp; messages', 'messages'], [9, 'Feedback &amp; guidance', 'feedback'], [10, 'International &amp; accessible', 'world'], [11, 'Graphics &amp; icons', 'icons'], [12, 'Proper colors', 'color'], [13, 'Organize &amp; lay out windows', 'layout']];

$('#sections').innerHTML = `
<section class="section" id="home"><div class="hero"><h1>Learn it like a lesson, not like a slide deck 👩‍🏫</h1>
  <p>Part 2 of the HCI study tool: <b style="color:var(--yellow)">Step 4 → Step 13</b> and <b style="color:var(--yellow)">Chapter 6 · Software Tools</b>, in the <b>same order as your slides</b>. Each topic has a one-line summary, the <b>original pictures</b> 📷 when the slide has one, an animation on a “whiteboard” 🟨 that you can touch, <b style="color:var(--teal)">real-life examples</b>, an <b style="color:var(--pink)">exam tip</b>, a mini-game 🎮 and a <b style="color:var(--yellow)">memory hook</b>.</p></div>
  <div class="cards">${HOMECARDS.map(([k, i, t, d]) => `<div class="card" data-go="${k}" role="button" tabindex="0"><div class="ic">${i}</div><b>${t}</b><span>${d}</span></div>`).join('')}</div>
  <div class="hero" style="padding-top:10px"><h3>Where these chapters fit — the steps for building an interface</h3>
  <div class="steps13"><div><b>Step 1</b> Know your user or client</div><div><b>Step 2</b> Business function <a href="../#c4">(part 1)</a></div><div><b>Step 3</b> Good screen design <a href="../#c5a">(part 1)</a></div>${STEPS13.map(([n, t, id]) => `<button data-topic="${id}"><b>Step ${n}</b> ${t} ✔</button>`).join('')}</div>
  <div class="hook" style="margin-top:18px"><span class="lbl">How to study with this tool</span><ol style="padding-left:20px"><li>Go topic by topic in order (the sidebar follows the slides). The animation plays by itself. Then <b>touch it and try it</b>.</li><li>Cover the screen and say the <b>one-line summary</b> out loud.</li><li>Win the <b>mini-game</b> ⭐⭐, then press <b>Mark as learned</b>.</li><li>Practise the codes in <b>Memory Tricks</b>, revise with <b>Flashcards</b>, then do the <b>Quiz</b>.</li></ol></div>
  <h3>Slide checklist — all 65 slides</h3><p style="font-size:14px">Click a slide to open its topic. It turns green when you mark the topic as learned.</p>
  <h4 style="margin-top:10px">Steps 4 → 13 (54 slides)</h4><div class="chk" data-d="A"></div><h4>Chapter 6 · Software Tools (11 slides)</h4><div class="chk" data-d="B"></div></div></section>
${Object.entries(SEC).map(([k, s]) => `<section class="section" id="sec-${k}"><div class="layout"><aside class="side" data-k="${k}"></aside><main class="content"><div class="page-title">${s.title}</div><div class="page-sub">${s.sub}</div>${XP}${ORDER.filter(id => TOPICS[id].sec === k).map(topicHtml).join('')}</main></div></section>`).join('')}
<section class="section" id="tricks"><div class="content" style="margin:auto"><div class="page-title">🧠 Memory Tricks — all lists in one place</div><div class="page-sub">Test yourself: turn on <b>Self-test mode</b>, read the code, say the list out loud, then click the card to check.</div><label><input type="checkbox" id="selftest"> Self-test mode (hide the answers)</label>
  <div class="tk">${ORDER.map(id => { const t = TOPICS[id], h = les(id).hook; return `<div class="mini" tabindex="0"><span class="tag b">${SEC[t.sec].short}</span><b>${t.nav}</b><div class="code">${t.code}</div><div class="sil">“${strip(h.line)}”</div><div class="ans">${h.list.map(([a, b]) => a.length < 3 ? b : `${a}: ${b}`).join(' · ')}</div></div>`; }).join('')}</div></div></section>
<section class="section" id="games"><div class="qz"><div class="page-title" style="text-align:center">🎮 60-second games</div><p class="page-sub" style="text-align:center">How many can you get before the time is over?</p><div class="fc-filter"><div class="seg" id="bzSeg"><button class="on" data-f="name">🔎 Name that control</button><button data-f="pick">🧩 Pick the right control</button></div></div><div class="board game bz"></div></div></section>
<section class="section" id="cards"><div class="fc-wrap"><div class="page-title" style="text-align:center">🃏 Flashcards</div><p class="page-sub" style="text-align:center">Click the card to flip. Use ← → keys or the buttons.</p>${filt('fcSeg')}
  <div class="fc" id="fc" tabindex="0" role="button" aria-label="Flip the card"><div class="fc-inner"><div class="fc-face fc-front"><span class="fc-meta"></span><div class="q"></div><p class="muted" style="margin-top:14px;font-size:13px">tap to see the answer</p></div><div class="fc-face fc-back"><span class="fc-meta"></span><div class="a"></div></div></div></div>
  <div class="fc-ctrl"><button class="btn alt" id="fcPrev">← Previous</button><span class="fc-count"></span><button class="btn alt" id="fcShuffle">🔀 Shuffle</button><button class="btn" id="fcNext">Next →</button></div></div></section>
<section class="section" id="quiz"><div class="qz"><div class="page-title" style="text-align:center">✅ Quiz</div><p class="page-sub" style="text-align:center">Exam-style questions plus <b>🎬 case scenarios</b> (a real situation → you pick the answer from the slides). Read the explanation after every answer.</p>${filt('qzSeg', '<button data-f="case">🎬 Case scenarios</button>')}<div class="qz-card"></div></div></section>`;

/* ---------- learned + stars ---------- */
let learned = store.get('hci3_learned', {}), STARS = store.get('hci3_stars', {}), BEST = store.get('hci3_best', {});
$$('.chk').forEach(c => { const d = c.dataset.d; c.innerHTML = TITLES[d].map((t, i) => `<button data-topic="${slideOwner[d + (i + 1)]}"><b>${i + 1}</b> ${t}</button>`).join(''); });
$$('.side').forEach(s => ORDER.filter(id => TOPICS[id].sec === s.dataset.k).forEach(id => {
  const t = TOPICS[id]; if (t.grp) s.append(el(`<div class="grp">${t.grp}</div>`));
  const a = el(`<a href="#${id}" data-t="${id}"><span class="dot"></span>${t.num} ${t.nav}</a>`);
  a.onclick = e => { e.preventDefault(); $('#' + id).scrollIntoView({ behavior: 'smooth' }); }; s.append(a);
}));
function refresh() {
  $('#progTotal').textContent = ORDER.length; $('#progCount').textContent = ORDER.filter(id => learned[id]).length;
  $$('.side a').forEach(a => a.classList.toggle('done', !!learned[a.dataset.t]));
  $$('.chk button').forEach(b => b.classList.toggle('ok', !!learned[b.dataset.topic]));
  $$('.mark button').forEach(b => { const on = !!learned[b.dataset.t]; b.classList.toggle('on', on); b.textContent = on ? '✔ Learned' : 'Mark as learned'; });
  const got = ORDER.reduce((a, id) => a + (STARS[id] || 0), 0), tot = ORDER.length * 2;
  $$('.xp').forEach(x => { $('b', x).textContent = `⭐ ${got} / ${tot}`; $('.fill', x).style.width = got / tot * 100 + '%'; $('.rank', x).textContent = got >= tot ? '🏆 HCI Master!' : got >= tot * .66 ? '🥇 Interface Wizard' : got >= tot * .33 ? '🥈 Rising Designer' : '🥉 Beginner'; });
}
$$('.mark button').forEach(b => b.onclick = () => { learned[b.dataset.t] = !learned[b.dataset.t]; store.set('hci3_learned', learned); refresh(); });

/* ---------- mini-games ---------- */
function game(host, id, level) {
  const G = TOPICS[id].game;
  const box = el(`<div class="board game"><span class="board-lbl">🎮 game · ⭐⭐</span><div class="ghead"><span class="lv">LEVEL ${level}</span><b>${G.title}</b><span class="gstar"></span></div><p>${G.intro}</p><div class="ga"></div><p class="gmsg" aria-live="polite"></p><button class="btn alt agn">↺ Play again</button></div>`);
  host.append(box);
  const ga = $('.ga', box), msg = $('.gmsg', box), star = () => { $('.gstar', box).textContent = STARS[id] ? '⭐'.repeat(STARS[id]) + ' won!' : ''; };
  let miss = 0;
  const win = () => {
    const n = miss ? 1 : 2; msg.innerHTML = `🎉 Done with ${miss} mistake${miss === 1 ? '' : 's'}! You earned ${'⭐'.repeat(n)}${miss ? ' Play again without mistakes for ⭐⭐.' : ''}`;
    if ((STARS[id] || 0) < n) { STARS[id] = n; store.set('hci3_stars', STARS); } star(); refresh(); confetti();
  };
  const bump = x => { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); };
  const sortGame = () => {
    let sel = null, left = G.items.length; msg.textContent = 'Click a card, then click the box it belongs to.';
    const pool = el('<div class="chips" style="margin-top:8px"></div>'), bins = el(`<div class="bins" ${G.bins.length === 6 ? 'style="grid-template-columns:repeat(auto-fit,minmax(min(230px,44%),1fr))"' : ''}></div>`);
    G.bins.forEach(([k, l, c]) => bins.append(el(`<div class="bin" data-k="${k}" role="button" tabindex="0" style="border-color:${c};--bc:${c}"><h5>${l}</h5><div class="chips"></div></div>`)));
    shuffle(G.items).forEach(([n, k]) => {
      const c = el(`<button class="chip" data-k="${k}">${n}</button>`);
      c.onclick = e => { if (c.classList.contains('good')) return; e.stopPropagation(); $$('.sel', pool).forEach(x => x.classList.remove('sel')); sel = c; c.classList.add('sel'); }; pool.append(c);
    });
    const drop = b => {
      if (!left) return; if (!sel) { msg.textContent = 'First click a card above.'; return; }
      if (sel.dataset.k === b.dataset.k) { sel.className = 'chip good pop'; $('.chips', b).append(sel); sel = null; if (--left) msg.textContent = '✔ Correct! Keep going…'; else win(); }
      else { miss++; bump(sel); msg.textContent = '✘ Not that one. ' + G.hint; }
    };
    $$('.bin', bins).forEach(b => { b.onclick = () => drop(b); b.onkeydown = e => { if (e.target === b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); drop(b); } }; });
    ga.append(pool, bins);
  };
  const orderGame = () => {
    let k = 0; msg.textContent = 'Click the first one.'; const pool = el('<div class="chips" style="margin-top:8px"></div>'), ol = el('<ol></ol>');
    shuffle(G.list.map((t, i) => [t, i])).forEach(([t, i]) => {
      const c = el(`<button class="chip" data-i="${i}">${t}</button>`);
      c.onclick = () => { if (i === k) { c.remove(); ol.append(el(`<li class="pop">${t}</li>`)); if (++k === G.list.length) win(); else msg.textContent = '✔ Correct! What comes next?'; } else { miss++; bump(c); msg.textContent = `✘ Not yet. You need number ${k + 1}.`; } }; pool.append(c);
    });
    ga.append(pool, ol);
  };
  const roundsGame = () => {
    let r = 0;
    const ask = () => {
      const [q, o, why] = G.rounds[r]; msg.textContent = ''; ga.innerHTML = `<p style="margin-top:8px"><b>${r + 1} / ${G.rounds.length}</b> &nbsp; ${q}</p>`;
      shuffle(o.map((t, i) => [t, i])).forEach(([t, i]) => {
        const b = el(`<button class="gopt" data-i="${i}">${t}</button>`);
        b.onclick = () => {
          if (i) { miss++; b.classList.add('no'); b.disabled = true; msg.textContent = '✘ Not that one. Try again.'; return; }
          b.classList.add('ok'); $$('.gopt', ga).forEach(x => { x.disabled = true; });
          if (++r === G.rounds.length) win(); else { msg.textContent = '✔ ' + why; const n = el('<button class="btn nxr">Next ▶</button>'); n.onclick = ask; ga.append(n); }
        }; ga.append(b);
      });
    }; ask();
  };
  const start = () => { miss = 0; ga.innerHTML = ''; ({ sort: sortGame, order: orderGame, rounds: roundsGame })[G.type](); };
  $('.agn', box).onclick = start; start(); star();
}

/* ---------- build a lesson section the first time it opens ---------- */
const built = {};
function build(k) {
  if (built[k]) return; built[k] = 1;
  ORDER.filter(id => TOPICS[id].sec === k).forEach((id, i) => {
    const t = $('#' + id), s = new Stage($('.host', t), les(id)); s.sec = k; Stage.all.push(s); game($('.gamehost', t), id, i + 1);
    $('.replay', t).onclick = () => { s.pause(); s.reset(); t.scrollIntoView({ behavior: 'smooth' }); s.play(true); };
  });
}
/* the whiteboard you are looking at plays by itself, once */
let cur = 'home';
function autoplay() {
  Stage.all.forEach(s => { if (s.playing) { const r = s.root.getBoundingClientRect(); if (!r.height || r.bottom < 90 || r.top > innerHeight - 40) s.pause(); } });
  if (CALM || window.FAST || Stage.all.some(s => s.playing)) return;
  const s = Stage.all.find(x => { if (x.sec !== cur || x.seen || x.touched) return false; const r = x.demo.getBoundingClientRect(), v = Math.min(r.bottom, innerHeight) - Math.max(r.top, 90); return v > Math.min(r.height * .6, innerHeight * .5); });
  if (s) s.play(true);
}
Stage.next = () => setTimeout(autoplay, 1500);
let deb; addEventListener('scroll', () => { clearTimeout(deb); deb = setTimeout(autoplay, 260); }, { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .04 });
$$('.reveal').forEach(e => io.observe(e));

/* ---------- navigation ---------- */
let tick = null, gm = 'name';
function show(id, keep) {
  let topic = null; if (Object.hasOwn(TOPICS, id) && !SEC[id]) { topic = id; id = TOPICS[id].sec; }
  if (!TABS.some(t => t[0] === id)) id = 'home';
  Stage.all.forEach(s => s.playing && s.pause()); clearInterval(tick); cur = id; if (SEC[id]) build(id); if (id === 'games') blitz(gm);
  $$('.section').forEach(s => s.classList.toggle('active', s.id === (SEC[id] ? 'sec-' + id : id)));
  $$('.tab').forEach(t => { const on = t.dataset.sec === id; t.classList.toggle('active', on); if (on) { const n = t.parentNode; n.scrollLeft = t.offsetLeft - n.offsetLeft - 60; } });
  if (topic) setTimeout(() => $('#' + topic).scrollIntoView(), 40); else scrollTo(0, 0);
  if (!keep) try { history.pushState(null, '', '#' + (topic || id)); } catch (e) { /* file preview */ }
  setTimeout(autoplay, 700);
}
document.addEventListener('click', e => { const t = e.target.closest('[data-sec],[data-go],[data-topic]'); if (t) show(t.dataset.sec || t.dataset.go || t.dataset.topic); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.card,.tk .mini')) e.target.click(); });
addEventListener('popstate', () => show(location.hash.slice(1) || 'home', true));
const seg = (id, cb) => $$(`#${id} button`).forEach(b => { b.onclick = () => { $$(`#${id} button`).forEach(x => x.classList.toggle('on', x === b)); cb(b.dataset.f); }; });

/* ---------- memory tricks ---------- */
$('#selftest').onchange = e => { $('.tk').classList.toggle('selftest', e.target.checked); $$('.tk .mini').forEach(m => m.classList.remove('show')); };
$$('.tk .mini').forEach(m => { m.onclick = () => m.classList.toggle('show'); });

/* ---------- flashcards ---------- */
(() => {
  const ALL = ORDER.flatMap(id => (les(id).cards || []).map(([q, a]) => ({ q, a, s: TOPICS[id].sec }))); let L = ALL, i = 0; const fc = $('#fc');
  const dr = () => { const c = L[i], was = fc.classList.contains('flip'); fc.classList.remove('flip'); $$('.fc-meta', fc).forEach(m => { m.textContent = SEC[c.s].short; }); $('.q', fc).textContent = c.q; setTimeout(() => { $('.a', fc).textContent = c.a; }, was ? 250 : 0); $('.fc-count').textContent = `${i + 1} / ${L.length}`; };
  const mv = n => { i = (i + n + L.length) % L.length; dr(); }, flip = () => fc.classList.toggle('flip');
  fc.onclick = flip; $('#fcPrev').onclick = () => mv(-1); $('#fcNext').onclick = () => mv(1); $('#fcShuffle').onclick = () => { L = shuffle(L); i = 0; dr(); };
  seg('fcSeg', f => { L = f === 'all' ? ALL : ALL.filter(c => c.s === f); i = 0; dr(); });
  addEventListener('keydown', e => { if (cur !== 'cards') return; if (e.key === 'ArrowRight') mv(1); else if (e.key === 'ArrowLeft') mv(-1); else if ((e.key === ' ' || e.key === 'Enter') && !e.target.matches('button')) { e.preventDefault(); flip(); } });
  dr();
})();

/* ---------- quiz ---------- */
(() => {
  const ALL = [...ORDER.flatMap(id => [les(id).check, ...(les(id).more || [])].map(([q, o, e]) => ({ q, o, e: `${e} (${TOPICS[id].sec === 'ch6' ? 'Ch 6, ' : ''}${slideText(id)})`, s: TOPICS[id].sec, id }))), ...CASES.map(([s, sc, q, o, e]) => ({ s, sc, q, o, e }))];
  let f = 'all', Q, i, ok, bad; const box = $('#quiz .qz-card');
  const start = () => { Q = shuffle(ALL.filter(x => f === 'all' || (f === 'case' ? x.sc : x.s === f))); i = ok = 0; bad = new Set(); dr(); };
  const result = () => {
    const p = Math.round(ok / Q.length * 100);
    box.innerHTML = `<div style="text-align:center"><div class="score-big">${p}%</div><p>${ok} / ${Q.length} correct. ${p >= 80 ? 'Excellent! 🏆' : p >= 60 ? 'Good. Read the topics below again. 💪' : 'Keep going. Replay the animations, then try again. 🌱'}</p></div>${bad.size ? `<p style="margin-top:14px"><b>Read again:</b></p><div class="btn-row">${[...bad].map(id => `<button class="btn alt" data-topic="${id}">${TOPICS[id].nav}</button>`).join('')}</div>` : ''}<div class="btn-row" style="justify-content:center"><button class="btn rs">↺ New quiz</button></div>`;
    $('.rs', box).onclick = start; if (p >= 80) confetti();
  };
  const dr = () => {
    if (i === Q.length) return result();
    const x = Q[i];
    box.innerHTML = `<div class="qz-top"><span>Question ${i + 1} of ${Q.length}</span><span>Score: ${ok}</span></div><div class="qz-bar"><div style="width:${i / Q.length * 100}%"></div></div>${x.sc ? `<div class="casebox">🎬 ${x.sc}</div>` : ''}<div class="qz-q">${x.q}</div><div class="os"></div><div class="qz-exp"></div><div class="btn-row" style="justify-content:space-between"><button class="btn alt fin">Finish now</button><button class="btn nx" hidden>Next →</button></div>`;
    shuffle(x.o.map((t, k) => [t, k])).forEach(([t, k], n) => {
      const b = el(`<button class="qz-opt" data-k="${k}">${'ABCD'[n]}. ${t}</button>`);
      b.onclick = () => {
        $$('.qz-opt', box).forEach(y => { y.disabled = true; if (y.dataset.k === '0') y.classList.add('right'); });
        if (k) { b.classList.add('wrong'); if (x.id) bad.add(x.id); } else ok++;
        const e = $('.qz-exp', box); e.innerHTML = `<b>${k ? '✘ Not quite.' : '✔ Correct!'}</b> ${x.e}`; e.classList.add('show'); $('.nx', box).hidden = false; $('.nx', box).focus({ preventScroll: true });
      }; $('.os', box).append(b);
    });
    $('.nx', box).onclick = () => { i++; dr(); };
    $('.fin', box).onclick = () => { const n = i + ($('.qz-exp.show', box) ? 1 : 0); if (!n) return start(); Q = Q.slice(0, n); i = n; dr(); };
  };
  seg('qzSeg', x => { f = x; start(); }); start();
})();

/* ---------- 60-second games ---------- */
const BW = (l, t, w, h) => `<i style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px;background:#fff;border:2px solid #2563eb;border-top-width:10px;border-radius:4px"></i>`, BS = (w, h, x) => `<div style="width:${w}px;height:${h}px;position:relative;margin:auto">${x}</div>`;
const BLITZ = {
  name: [
    ['<label><input type="radio" checked> Small</label> &nbsp; <label><input type="radio"> Large</label>', 'Radio buttons'],
    ['<label><input type="checkbox" checked> Milk</label> &nbsp; <label><input type="checkbox" checked> Sugar</label>', 'Check boxes'],
    [`<div style="display:grid;grid-template-columns:repeat(6,28px);gap:4px;justify-content:center">${['#2563eb', '#7c3aed', '#16a34a', '#ea580c', '#db2777', '#0d9488'].map(c => `<i style="height:28px;background:${c};border-radius:4px"></i>`).join('')}</div>`, 'Palette'],
    ['<span style="display:inline-flex"><span class="in1" style="width:60px">12</span><span class="b" style="font-size:10px;line-height:1.2;padding:2px 7px">▲<br>▼</span></span>', 'Spin box'],
    ['<div style="width:120px;margin:auto;text-align:left"><div class="in1">Regular</div><div class="lst"><button class="on">Regular</button><button>Italic</button><button>Bold</button></div></div>', 'Combo box'],
    ['<input type="range" value="60" style="width:220px"><br>0 &nbsp; &nbsp; 50 &nbsp; &nbsp; 100', 'Slider'],
    ['<div style="width:250px;margin:auto;text-align:left"><span class="b on">General</span> <span class="b">Sound</span><div style="border:1.5px solid #94a3b8;height:46px;background:#fff;margin-top:6px"></div></div>', 'Tabs'],
    ['<div style="text-align:left;width:190px;margin:auto">▾ 📁 Desktop<br>&emsp;▾ 📁 Documents<br>&emsp;&emsp;▸ 📁 Music</div>', 'Tree view'],
    [BS(220, 120, BW(0, 0, 110, 60) + BW(110, 0, 110, 60) + BW(0, 60, 110, 60) + BW(110, 60, 110, 60)), 'Tiled windows'],
    [BS(220, 130, [0, 1, 2, 3].map(i => BW(i * 26, i * 18, 130, 70)).join('')), 'Cascading windows'],
    [BS(230, 130, BW(10, 30, 110, 70) + BW(80, 0, 100, 60) + BW(120, 60, 100, 60)), 'Overlapping windows'],
    ['<div style="display:grid;grid-template-columns:repeat(7,26px);justify-content:center"><b>S</b><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b>' + Array.from({ length: 14 }, (_, i) => `<span ${i === 8 ? 'style="background:#fde047;border-radius:4px"' : ''}>${i + 1}</span>`).join('') + '</div>', 'Date-picker'],
    [`<div class="mw" style="display:inline-flex;gap:4px;padding:5px">${'📄 📂 💾 ✂️ 📋'.split(' ').map(x => `<span class="b">${x}</span>`).join('')}</div>`, 'Toolbar'],
    ['<div class="mw" style="display:inline-flex;gap:18px;padding:6px 14px"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div>', 'Menu bar'],
    ['<div style="display:inline-flex;align-items:flex-start;text-align:left"><div class="lst"><button>Rows</button><button class="on">Chart ▸</button></div><div class="lst" style="margin-top:30px"><button>On This Sheet</button><button>As New Sheet</button></div></div>', 'Cascading menu'],
    ['<div style="width:26px;height:120px;border:1.5px solid #94a3b8;border-radius:4px;margin:auto;background:#fff;display:grid;grid-template-rows:22px 1fr 22px;font-size:11px"><span>▲</span><span style="position:relative;background:#e2e8f0"><i style="position:absolute;left:0;right:0;top:20%;height:30%;background:#2563eb"></i></span><span>▼</span></div>', 'Scroll bar']],
  pick: [['Choose exactly one of four delivery speeds, all visible.', 'Radio buttons'], ['Tick every language you speak.', 'Check boxes'], ['Set the volume from 0 to 100.', 'Slider'], ['Write a complaint of any length.', 'Multiple-line text box'], ['Choose a wall color by looking at it.', 'Palette'], ['Pick a birthday without typing it wrong.', 'Date-picker'], ['Open folders inside folders.', 'Tree view'], ['Number of guests, 1 to 8, with ▲▼ or typing.', 'Spin box'], ['Font size: pick from a closed list, or type 13.', 'Drop-down combo box'], ['Show 20 shop departments without scrolling.', 'Two-dimensional menu'], ['Actions that depend on what is under the cursor.', 'Pop-up menu'], ['Five pages of settings in one small window.', 'Tabs'], ['Ask for a file name before saving.', 'Dialog box'], ['Print from anywhere without the menu.', 'Keyboard shortcut'], ['A simple yes or no.', 'Binary menu']]
};
function blitz(key) {
  gm = key; clearInterval(tick); const z = $('.bz'), items = BLITZ[key], names = items.map(x => x[1]);
  const idle = h => { z.innerHTML = `<span class="board-lbl">🎮 60 seconds</span><div class="demo" style="text-align:center;min-height:0;padding:24px 0">${h}<p style="margin-top:14px"><button class="btn go2">▶ Start the clock</button></p></div>`; $('.go2', z).onclick = start; };
  const start = () => {
    let t = 60, n = 0, q = shuffle(items), k = 0; const bad = new Set();
    z.innerHTML = '<div class="demo"><div class="row" style="justify-content:space-between"><b class="big">✔ <span class="sc2">0</span></b><b class="big tm">60 s</b></div><div class="meter" style="margin:6px 0 12px"><i style="width:100%;transition:width 1s linear"></i></div><div class="pr" style="min-height:160px;display:grid;place-items:center;text-align:center;font-size:17px"></div><div class="opts"></div></div>';
    const ask = () => {
      if (k === q.length) { q = shuffle(items); k = 0; } const [h, a] = q[k++], o = $('.opts', z); $('.pr', z).innerHTML = `<div inert>${h}</div>`; o.innerHTML = '';
      shuffle([a, ...shuffle(names.filter(x => x !== a)).slice(0, 3)]).forEach(x => { const b = el(`<button class="gopt">${x}</button>`); b.onclick = () => { if (x === a) { $('.sc2', z).textContent = ++n; ask(); } else { bad.add(a); b.classList.add('no'); $$('.gopt', o).forEach(y => { y.disabled = true; if (y.textContent === a) y.classList.add('ok'); }); setTimeout(() => o.isConnected && ask(), 1200); } }; o.append(b); });
    };
    ask(); clearInterval(tick);
    tick = setInterval(() => {
      t--; $('.tm', z).textContent = t + ' s'; $('.meter i', z).style.width = t / 60 * 100 + '%'; if (t > 0) return;
      clearInterval(tick); const rec = n > (BEST[key] || 0); if (rec) { BEST[key] = n; store.set('hci3_best', BEST); confetti(); }
      idle(`<p class="big" style="font-size:32px">${n} correct</p><p>${rec ? '🏆 New record!' : `Your record is ${BEST[key] || 0}.`}</p>${bad.size ? `<p>Look again at: <b>${[...bad].join(', ')}</b></p>` : ''}`);
    }, 1000);
  };
  idle(`<p style="font-size:38px">${key === 'name' ? '🔎' : '🧩'}</p><p>${key === 'name' ? 'You see a control. What is it called?' : 'You read a need. Which control or menu is best?'}</p><p>Your record: <b>${BEST[key] || 0}</b></p>`);
}
seg('bzSeg', blitz);
refresh(); show(location.hash.slice(1) || 'home', true);
