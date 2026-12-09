/* Pages, navigation, memory tools, games, quiz */
const GROUPS = [['menu', 'Step 4: menus'], ['win', 'Step 5: windows'], ['ctl', 'Steps 6 and 7: controls'], ['msg', 'Steps 8 and 9: words and feedback'], ['look', 'Steps 10 to 13: the look'], ['ch6', 'Chapter 6: software tools']];
const TITLES = {
  A: ['Title: Step 4 to Step 13', 'Step 4: seven topics', 'Task-related organization', 'Five menu structures', 'Linear information structure', 'Contextual structure', 'Single menus', 'Drop-down example', 'Edit menu example', 'Cascade and download box', 'Boot menu example', 'Pull-down, pop-up, toolbar', 'Pull-down and cascading', 'Tool bars', 'Pop-up menus', 'Dialogue box', 'Iconic menus', 'Long lists: sliders', 'Two-dimensional menus', 'Grocery shop example', 'Map of Europe example', 'Key-driven interface', 'Common GUI terms', 'Hierarchy: Menu 1 to 10', 'Hierarchical menus', 'Networked menus', 'Nested list example', 'Step 5: window styles', 'Tiled windows', 'Overlapping windows', 'Cascading windows', 'Primary and secondary', 'Dialog boxes', 'Pop-up windows', 'Step 6: device controls', 'Step 7: six families', 'Button', 'Text entry', 'Selection controls', 'Selection (continued)', 'Spin and combo boxes', 'Drop-down combo boxes', 'Other operable controls', 'Other controls, again', 'Slider parts', 'Tabs', 'Date-picker', 'Tree view, scroll bar', 'Step 8: text, messages', 'Step 9: feedback', 'Step 10: international', 'Step 11: graphics', 'Step 12: colors', 'Step 13: layout'],
  B: ['Title: Software Tools', 'Layered architecture', 'User, UI, application', 'Types of software', 'Event-driven programming', 'Chapter 6 topics', 'Model, build, evaluate', 'Interaction design model', 'Modeling tools, UML', 'Six criteria', 'NetBeans and .NET']
};
const byId = id => LESSONS.find(l => l.id === id);
const slideLesson = {}; LESSONS.forEach(l => l.notes.forEach(([s]) => (slideLesson[s] = slideLesson[s] || []).push(l)));
const main = $('#main'); let stage = null;
const sName = s => 'Slide ' + s.slice(1);

function score() { const n = LESSONS.filter(l => Store.d.done[l.id]).length; $('#score').innerHTML = `<b>${n}</b> of ${LESSONS.length} <span>lessons done</span>`; return n; }
const win = (g, title, right, inner, cls = '') => `<div class="window ${cls}" data-g="${g}"><div class="tbar"><span>${title}</span><span class="r">${right || ''}</span></div><div class="in">${inner}</div></div>`;

/* Folder icons for the home desktop: one small picture per step */
const PIC = {
  4: '<path d="M30 34h32M30 43h24M30 52h28"/>', 5: '<rect x="28" y="32" width="24" height="18"/><rect x="38" y="40" width="24" height="18"/>', 6: '<rect x="37" y="30" width="18" height="28" rx="9"/><path d="M46 30v10"/>',
  7: '<rect x="28" y="32" width="36" height="10" rx="3"/><circle cx="33" cy="52" r="4"/><rect x="46" y="48" width="8" height="8"/>', 8: '<path d="M28 32h36v18H44l-7 7v-7h-9z"/>', 9: '<path d="M36 52V42a10 10 0 0 1 20 0v10l4 2H32zM43 58h6"/>',
  10: '<circle cx="46" cy="44" r="14"/><path d="M32 44h28M46 30c-8 9-8 19 0 28M46 30c8 9 8 19 0 28"/>', 11: '<rect x="28" y="31" width="36" height="26"/><path d="M30 55l11-12 8 8 5-5 8 9"/><circle cx="55" cy="38" r="3"/>', 12: '<circle cx="40" cy="40" r="9"/><circle cx="52" cy="40" r="9"/><circle cx="46" cy="50" r="9"/>', 13: '<rect x="28" y="31" width="36" height="27"/><path d="M28 39h36M41 39v19"/>',
  ev: '<path d="M48 29l-12 17h9l-3 13 14-18h-10z"/>',
  model: '<rect x="28" y="31" width="14" height="10"/><rect x="50" y="46" width="14" height="10"/><path d="M42 36h15v10"/>', stack: '<path d="M30 56h32M34 48h28M40 40h22M46 32h16"/>'
};
const folder = k => `<svg viewBox="0 0 92 72" aria-hidden="true"><path d="M4 12a4 4 0 0 1 4-4h24l7 8h45a4 4 0 0 1 4 4v44a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="var(--c)" stroke="#16213e" stroke-width="2.5"/><rect x="4" y="23" width="84" height="45" rx="4" fill="#fff" stroke="#16213e" stroke-width="2.5"/><g fill="none" stroke="var(--c)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${PIC[k]}</g></svg>`;

const P = {
  home() {
    const n = score(), next = byId(Store.d.last) || LESSONS.find(l => !Store.d.done[l.id]) || LESSONS[0];
    const cnt = ls => `${ls.filter(l => Store.d.done[l.id]).length} of ${ls.length}`;
    const c6 = LESSONS.filter(l => l.g === 'ch6');
    main.innerHTML = `<div class="home">${win('menu', 'Welcome', '', `<h1>Learn interfaces by poking at them</h1><p>All 65 slides of two HCI lectures, rebuilt as ${LESSONS.length} small things you can click, drag and break: <b>Steps 4 to 13</b> and <b>Chapter 6, Software tools</b>.</p><p>Pico, the yellow cursor, shows you first. Then it is your turn.</p><div class="row" style="margin-bottom:20px"><button class="btn" data-go="learn-${next.id}">${n || Store.d.last ? 'Continue: ' + next.short : 'Start with the road map'}</button><button class="btn lite" data-go="slides">See all slides</button></div><div class="meter" role="img" aria-label="${n} of ${LESSONS.length} lessons done"><i style="width:${n / LESSONS.length * 100}%"></i></div><p style="margin:6px 0 0">${n} of ${LESSONS.length} lessons done</p>`, 'welcome')}
      <div><h2 class="homehead">Steps 4 to 13</h2><div class="folders">${STEPS.map(([s, g, t]) => { const ls = LESSONS.filter(l => l.step === s); return `<button class="folder" data-g="${g}" data-go="learn-${ls[0].id}">${folder(s)}<span><b>Step ${s}</b>${t}</span><small>${cnt(ls)}</small></button>`; }).join('')}</div>
      <h2 class="homehead">Chapter 6</h2><div class="folders">${[['stack', 'Under your app', 'Overview, layers, UI', 0, 3], ['ev', 'Software and events', 'Types, who is in control', 3, 5], ['model', 'Model and build', 'Design loop, UML, tools', 5, 9]].map(([p, t, s, a, b]) => `<button class="folder" data-g="ch6" data-go="learn-${c6[a].id}">${folder(p)}<span><b>${t}</b>${s}</span><small>${cnt(c6.slice(a, b))}</small></button>`).join('')}</div></div></div>`;
  },

  learn(id) {
    const l = byId(id) || LESSONS[0], i = LESSONS.indexOf(l); Store.d.last = l.id; Store.save();
    const sl = l.notes.map(n => +n[0].slice(1)), A = l.notes[0][0][0] === 'A';
    main.innerHTML = `<div class="learn"><nav class="tree" aria-label="Lessons">${GROUPS.map(([g, t]) => `<details data-g="${g}" ${g === l.g ? 'open' : ''}><summary>${t}</summary>${LESSONS.filter(x => x.g === g).map(x => `<button class="leaf ${Store.d.done[x.id] ? 'done' : ''}" data-go="learn-${x.id}" ${x === l ? 'aria-current="page"' : ''}>${x.short}</button>`).join('')}</details>`).join('')}</nav>
      <article class="window lesson" data-g="${l.g}"><div class="tbar"><span>${typeof l.step === 'number' ? 'Step ' + l.step : 'Chapter 6'}</span><span class="r">${A ? 'Steps deck' : 'Chapter 6 deck'}, slide${sl.length > 1 ? 's' : ''} ${sl.join(', ')}</span></div><div class="in"><h1>${l.title}</h1><p class="idea">${l.idea}</p><div class="stagehost"></div>
      <div class="under"><section><h2>What the slides say</h2><ul class="notes">${l.notes.map(([s, t]) => `<li><span class="s">${sName(s)}</span><div>${t}</div></li>`).join('')}</ul></section>
      <section><div class="hook"><h3>Remember it</h3>${hookHtml(l)}</div><div class="extra"><h3>Make it real</h3>${l.extra}</div></section></div>
      <section class="check"><h2>Quick check</h2></section>
      <div class="pager"><button class="btn lite" ${i ? `data-go="learn-${LESSONS[i - 1].id}"` : 'disabled'}>Back</button><button class="btn" data-go="${i < LESSONS.length - 1 ? 'learn-' + LESSONS[i + 1].id : 'quiz'}">${i < LESSONS.length - 1 ? 'Next: ' + LESSONS[i + 1].short : 'Take the quiz'}</button></div></div></article></div>`;
    stage = new Stage($('.stagehost'), l);
    mcq($('.check'), l.check, (first, b) => { Store.d.done[l.id] = 1; Store.save(); score(); confetti(b); const f = $('.leaf[aria-current]'); f && f.classList.add('done'); });
    const cur = $('.leaf[aria-current]'), tr = $('.tree'); if (cur) tr.scrollTop = cur.offsetTop - tr.clientHeight / 2;
  },

  tricks() {
    main.innerHTML = `<div class="page">${win('look', 'Memorize', '', `<h1>Memory tricks</h1><p class="lead">Every list in both lectures as one silly line. Read the line aloud, turn on the self-test, say what each letter stands for, then tap a black bar to check.</p><button class="btn lite tst" aria-pressed="false">Turn on self-test</button><div class="tricks">${LESSONS.map(l => `<div class="hook" data-g="${l.g}"><h3>${l.title}</h3>${hookHtml(l)}<button class="btn lite" data-go="learn-${l.id}" style="margin-top:12px;padding:4px 10px;font-size:15px">Open lesson</button></div>`).join('')}</div>`)}</div>`;
    $('.tst').onclick = e => { const on = $('.tricks').classList.toggle('hide'); e.target.textContent = on ? 'Turn off self-test' : 'Turn on self-test'; e.target.setAttribute('aria-pressed', on); $$('.tricks dd').forEach(x => { x.classList.remove('show'); x.tabIndex = on ? 0 : -1; }); };
    $$('.tricks dd').forEach(x => { x.onclick = () => x.classList.toggle('show'); x.onkeydown = e => { if (e.key === 'Enter') x.click(); }; });
  },

  cards() {
    const all = LESSONS.flatMap(l => (l.cards || []).map(([f, b]) => ({ f, b, l }))); let deck = 'all', q = [], flip = false;
    main.innerHTML = `<div class="page">${win('win', 'Memorize', '', `<h1>Flashcards</h1><p class="lead">Say the answer before you flip. “Again” puts the card back a few places. “Got it” retires it until you start over.</p><div class="row"><div class="seg ds0"><button data-d="all" aria-pressed="true">Everything</button><button data-d="A">Steps 4 to 13</button><button data-d="ch6">Chapter 6</button></div><span class="lf2"></span></div><div class="cdh"></div>`)}</div>`;
    const load = () => { q = shuffle(all.filter(c => !Store.d.known[c.f] && (deck === 'all' || (deck === 'ch6') === (c.l.g === 'ch6')))); dr(); };
    const tot = () => all.filter(c => deck === 'all' || (deck === 'ch6') === (c.l.g === 'ch6')).length;
    const dr = () => {
      flip = false; $('.lf2').innerHTML = `<b>${tot() - q.length}</b> of ${tot()} learned`; const h = $('.cdh');
      if (!q.length) { h.innerHTML = '<p class="big" style="margin:30px 0 14px">Every card learned.</p><button class="btn over">Start over</button>'; $('.over').onclick = () => { all.forEach(c => delete Store.d.known[c.f]); Store.save(); load(); }; return; }
      const c = q[0]; h.innerHTML = `<div class="card3d" data-g="${c.l.g}"><button aria-live="polite"><span class="face f">${c.f}</span><span class="face b" aria-hidden="true">${c.b}</span></button></div><div class="row" style="justify-content:center"><button class="btn lite ag">Again</button><button class="btn flp">Flip</button><button class="btn lite gt">Got it</button></div><p style="text-align:center;margin-top:12px"><button class="btn lite" data-go="learn-${c.l.id}" style="padding:4px 10px;font-size:15px">Open the lesson: ${c.l.short}</button></p>`;
      const b = $('.card3d button'), f = () => { flip = !flip; b.classList.toggle('flip', flip); $('.face.f').setAttribute('aria-hidden', flip); $('.face.b').setAttribute('aria-hidden', !flip); }; b.onclick = $('.flp').onclick = f;
      $('.ag').onclick = () => { q.splice(Math.min(4, q.length), 0, q.shift()); dr(); }; $('.gt').onclick = () => { Store.d.known[q.shift().f] = 1; Store.save(); dr(); };
    };
    $$('.ds0 button').forEach(b => b.onclick = () => { deck = b.dataset.d; $$('.ds0 button').forEach(x => x.setAttribute('aria-pressed', x === b)); load(); }); load();
    P.keys = e => { if (e.key === 'ArrowRight') $('.gt')?.click(); else if (e.key === 'ArrowLeft') $('.ag')?.click(); else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); $('.flp')?.click(); } };
  },

  order() {
    const L = ['roadmap', 'topics', 'struct', 'device', 'families', 'select', 'slparts', 'feedback', 'world', 'layers', 'cycle', 'criteria'].map(byId);
    main.innerHTML = `<div class="page">${win('ctl', 'Play', '', `<h1>Rebuild the list</h1><p class="lead">The items fell on the floor. Tap them back in the right order, the way the slides list them.</p><div class="seg os0">${L.map((l, i) => `<button data-i="${i}">${l.short}</button>`).join('')}</div><div class="og" style="margin-top:20px"></div>`)}</div>`;
    const go = l => {
      const it = l.hook.list.map(x => x[1].replace(/ \((\d+|bottom|over all)\)$/, '')); let k = 0, miss = 0; const g = $('.og'); g.dataset.g = l.g;
      g.innerHTML = `<div class="chips pl1">${shuffle(it.map((t, i) => [t, i])).map(([t, i]) => `<button class="chip" data-i="${i}">${t}</button>`).join('')}</div><ol class="out" style="min-height:120px;margin:16px 0;font-size:19px;padding-left:34px"></ol><p class="ms0" aria-live="polite">Tap the first item.</p><div class="row" style="margin-top:10px"><button class="btn lite hnt">Show the memory line</button><button class="btn lite agn">Shuffle again</button></div>`;
      $$('.pl1 .chip').forEach(c => c.onclick = () => { if (+c.dataset.i === k || it[k] === c.textContent) { c.remove(); $('.out').append(el(`<li class="pop">${it[k]}</li>`)); k++; $('.ms0').innerHTML = k === it.length ? `<b>List complete</b> with ${miss} ${miss === 1 ? 'mistake' : 'mistakes'}.` : 'Right. Next?'; if (k === it.length) confetti($('.out')); } else { miss++; c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); $('.ms0').textContent = `Not yet. You need number ${k + 1}.`; } });
      $('.hnt').onclick = () => $('.hnt').outerHTML = `<span class="hook" style="padding:8px 14px"><span class="line" style="margin:0">${l.hook.line}</span></span>`; $('.agn').onclick = () => go(l);
    };
    $$('.os0 button').forEach(b => b.onclick = () => { $$('.os0 button').forEach(x => x.setAttribute('aria-pressed', x === b)); go(L[b.dataset.i]); }); $('.os0 button').click();
  },

  name() {
    const b = '2px solid var(--line)', S = (w, h, x) => `<div style="width:${w}px;height:${h}px;position:relative;margin:auto">${x}</div>`, W = (l, t, w, h) => `<i style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px;background:#fff;border:${b};border-top-width:10px"></i>`;
    const I = [
      ['<label><input type="radio" checked> Small</label> <label><input type="radio"> Large</label>', 'Radio buttons'], ['<label><input type="checkbox" checked> Milk</label> <label><input type="checkbox" checked> Sugar</label>', 'Check boxes'],
      [`<div style="display:grid;grid-template-columns:repeat(6,28px);gap:4px;justify-content:center">${['#1f5eea', '#7a3fe0', '#0a7a55', '#b9460e', '#c22566', '#0b6f80'].map(c => `<i style="height:28px;background:${c};border:${b}"></i>`).join('')}</div>`, 'Palette'], ['<span style="display:inline-flex"><span class="in1" style="width:60px">12</span><span class="b" style="font-size:10px;line-height:1.2;padding:2px 7px">▲<br>▼</span></span>', 'Spin box'],
      ['<div style="width:110px;margin:auto;text-align:left"><div class="in1">Regular</div><div class="lst"><button class="on">Regular</button><button>Italic</button><button>Bold</button></div></div>', 'Combo box'], ['<input type="range" value="60" style="width:220px"><br>0 &nbsp; 50 &nbsp; 100', 'Slider'],
      [`<div style="width:250px;margin:auto;text-align:left"><span class="b on" style="border-bottom:0">General</span><span class="b" style="border-bottom:0">Sound</span><div style="border:${b};height:46px;background:#fff;margin-top:4px"></div></div>`, 'Tabs'], ['<div style="text-align:left;width:190px;margin:auto">▾ 📁 Desktop<br>&emsp;▾ 📁 Documents<br>&emsp;&emsp;▸ 📁 Music</div>', 'Tree view'],
      [S(220, 120, W(0, 0, 110, 60) + W(110, 0, 110, 60) + W(0, 60, 110, 60) + W(110, 60, 110, 60)), 'Tiled windows'], [S(220, 130, [0, 1, 2, 3].map(i => W(i * 26, i * 18, 130, 70)).join('')), 'Cascading windows'], [S(230, 130, W(10, 30, 110, 70) + W(80, 0, 100, 60) + W(120, 60, 100, 60)), 'Overlapping windows'],
      ['<div style="display:grid;grid-template-columns:repeat(7,26px);justify-content:center;font-size:15px"><b>S</b><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b>' + Array.from({ length: 14 }, (_, i) => `<span ${i === 8 ? 'style="background:var(--sun)"' : ''}>${i + 1}</span>`).join('') + '</div>', 'Date-picker'],
      [`<div class="mw" style="display:inline-flex;gap:4px;padding:5px">${'📄 📂 💾 ✂️ 📋'.split(' ').map(x => `<span class="b">${x}</span>`).join('')}</div>`, 'Toolbar'], ['<div class="mw" style="display:inline-flex;gap:18px;padding:6px 14px"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div>', 'Menu bar'],
      ['<div style="display:inline-flex;align-items:flex-start;text-align:left"><div class="lst"><button>Rows</button><button class="on">Chart ▸</button></div><div class="lst" style="margin-top:34px"><button>On This Sheet</button><button>As New Sheet</button></div></div>', 'Cascading menu'], [`<div style="width:26px;height:120px;border:${b};margin:auto;background:#fff;display:grid;grid-template-rows:24px 1fr 24px;font-size:12px"><span>▲</span><span style="position:relative;background:var(--soft)"><i style="position:absolute;left:0;right:0;top:20%;height:30%;background:var(--ink)"></i></span><span>▼</span></div>`, 'Scroll bar']];
    blitz('Name that control', 'Sixty seconds. What is it called?', I, 'name');
  },

  pick() {
    blitz('Pick the right control', 'Sixty seconds. A real situation, and the best control or menu for it.', [
      ['The customer chooses exactly one of four delivery speeds, all visible.', 'Radio buttons'], ['Students tick every language they speak.', 'Check boxes'], ['Set the volume from 0 to 100.', 'Slider'], ['Write a complaint of any length.', 'Multiple-line text box'], ['Choose a wall color by looking at it.', 'Palette'], ['Pick a birthday without typing it wrong.', 'Date-picker'], ['Browse folders inside folders.', 'Tree view'], ['Set the number of guests, 1 to 8, by clicking up or down, or typing.', 'Spin box'], ['Choose a font size from a closed list, or type 13.', 'Drop-down combo box'], ['Show 20 grocery departments on one web page without scrolling.', 'Two-dimensional menu'], ['Offer actions that depend on the object under the cursor.', 'Pop-up menu'], ['Fit five pages of settings into one small window.', 'Tabs'], ['Ask for a file name before saving.', 'Dialog box'], ['Print from any program without climbing the menu tree.', 'Keyboard shortcut'], ['Ask a simple yes or no.', 'Binary menu']], 'pick');
  },

  quiz() {
    const all = LESSONS.flatMap(l => [l.check, ...(l.more || [])].map(q => ({ q, l }))); let deck = 'all', len = 10;
    main.innerHTML = `<div class="page">${win('menu', 'Play', '', '<h1>Quiz</h1><div class="qz"></div>')}</div>`;
    const setup = () => { $('.qz').innerHTML = `<p class="lead">${all.length} questions from both lectures. One try each, with the reason after every answer.</p><p style="margin-bottom:6px"><b>Questions from</b></p><div class="seg qd">${[['all', 'Everything'], ['A', 'Steps 4 to 13'], ['ch6', 'Chapter 6']].map(([k, t]) => `<button data-d="${k}" aria-pressed="${k === deck}">${t}</button>`).join('')}</div><p style="margin:16px 0 6px"><b>How many</b></p><div class="seg ql">${[10, 20, 999].map(n => `<button data-n="${n}" aria-pressed="${n === len}">${n === 999 ? 'All' : n}</button>`).join('')}</div><p style="margin-top:22px"><button class="btn stq">Start the quiz</button></p>`; $$('.qd button').forEach(b => b.onclick = () => { deck = b.dataset.d; setup(); }); $$('.ql button').forEach(b => b.onclick = () => { len = +b.dataset.n; setup(); }); $('.stq').onclick = run; };
    const run = () => {
      const Q = shuffle(all.filter(x => deck === 'all' || (deck === 'ch6') === (x.l.g === 'ch6'))).slice(0, len); let i = 0, ok = 0; const bad = new Set();
      const next = () => {
        const h = $('.qz');
        if (i === Q.length) { const p = Math.round(ok / Q.length * 100); h.innerHTML = `<p class="big" style="font-size:40px">${ok} of ${Q.length}</p><p class="lead">${p === 100 ? 'Perfect. Explain one lesson to a friend to make it stick.' : p >= 70 ? 'Strong. Repair the gaps below and go again.' : 'Good practice. Replay these lessons, then try again.'}</p>${bad.size ? `<p style="margin-bottom:8px"><b>Review these lessons</b></p><div class="chips">${[...bad].map(l => `<button class="chip" data-go="learn-${l.id}">${l.short}</button>`).join('')}</div>` : ''}<p style="margin-top:22px"><button class="btn agq">New quiz</button></p>`; $('.agq').onclick = setup; if (p >= 70) confetti(h); return; }
        h.innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:6px"><span>Question ${i + 1} of ${Q.length}</span><span>${ok} right</span></div><div class="meter" style="margin-bottom:18px"><i style="width:${i / Q.length * 100}%"></i></div><div class="qh"></div>`;
        const box = mcq($('.qh'), Q[i].q, right => { if (right) ok++; else bad.add(Q[i].l); const b = el(`<button class="btn" style="margin-top:14px">${i + 1 < Q.length ? 'Next question' : 'See my result'}</button>`); b.onclick = () => { i++; next(); }; $('.qh').append(b); b.focus({ preventScroll: true }); }); box.oneTry = true;
      }; next();
    }; setup();
  },

  slides() {
    const grid = (d, g) => `<div class="slides">${TITLES[d].map((t, i) => { const ls = slideLesson[d + (i + 1)] || []; const l = ls[0]; return `<button class="slide ${l && ls.every(x => Store.d.done[x.id]) ? 'done' : ''}" data-g="${l ? l.g : g}" data-go="learn-${l ? l.id : ''}" data-s="${d}${i + 1}"><b>${i + 1}</b>${t}</button>`; }).join('')}</div>`;
    main.innerHTML = `<div class="page">${win('menu', 'Slides', '', `<h1>Every slide, and where it lives</h1><p class="lead">Tap a slide to open its lesson. It fills with color once you pass that lesson’s quick check.</p><h2>Steps 4 to 13 (54 slides)</h2>${grid('A', 'menu')}<h2>Chapter 6, Software tools (11 slides)</h2>${grid('B', 'ch6')}<button class="btn lite rst">Reset my progress</button>`)}</div>`;
    let armed = false; $('.rst').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Tap again to erase all progress'; return; } Store.d = { done: {}, known: {}, best: {}, last: '' }; Store.save(); score(); P.slides(); };
  },

  sheet() {
    main.innerHTML = `<div class="page sheet">${win('ch6', 'Memorize', '', `<h1>Revision sheet</h1><p class="lead noprint">Both lectures on one page, with the memory lines. Print it or save it as a PDF.</p><button class="btn noprint prn">Print or save as PDF</button>${LESSONS.map(l => `<section data-g="${l.g}"><h2>${l.title}</h2><ul class="notes">${l.notes.map(([s, t]) => `<li><span class="s">${s[0] === 'A' ? '' : 'Ch 6 '}${sName(s)}</span><div>${t}</div></li>`).join('')}</ul><p class="mn"><b>Remember:</b> ${l.hook.line.replace(/<\/?b>/g, '')}</p></section>`).join('')}`)}</div>`;
    $('.prn').onclick = () => print();
  }
};
const hookHtml = l => `<p class="line">${l.hook.line}</p><dl>${l.hook.list.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${l.hook.tip ? `<p style="margin-top:10px">${l.hook.tip}</p>` : ''}`;

let tick = null;
function blitz(title, lead, items, key) {
  main.innerHTML = `<div class="page">${win('win', 'Play', '', `<h1>${title}</h1><p class="lead">${lead}</p><div class="bz"><p>Best so far: <b>${Store.d.best[key] || 0}</b></p><p style="margin-top:14px"><button class="btn go2">Start the clock</button></p></div>`)}</div>`;
  const names = [...new Set(items.map(x => x[1]))], z = $('.bz');
  const start = () => {
    let t = 60, n = 0, q = shuffle(items), k = 0, bad = [];
    z.innerHTML = `<div class="row" style="justify-content:space-between"><span class="big">Score <b class="sc2">0</b></span><span class="big tm">60 s</span></div><div class="meter" style="margin:6px 0 16px"><i style="width:100%;transition:width 1s linear"></i></div><div class="pr mw" style="min-height:170px;display:grid;place-items:center;text-align:center;padding:18px;font-size:19px;background:var(--mist)"></div><div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin:14px 0 0;max-width:none"></div>`;
    const ask = () => { if (k === q.length) { q = shuffle(items); k = 0; } const [h, a] = q[k++]; $('.pr').innerHTML = `<div inert>${h}</div>`; const o = $('.bz .opts'); o.innerHTML = ''; shuffle([a, ...shuffle(names.filter(x => x !== a)).slice(0, 3)]).forEach(x => { const b = el(`<button class="opt">${x}</button>`); b.onclick = () => { if (x === a) { n++; $('.sc2').textContent = n; ask(); } else { bad.push(a); b.classList.add('no'); $$('.opt', o).forEach(y => { y.disabled = true; if (y.textContent === a) y.classList.add('ok'); }); setTimeout(() => o.isConnected && ask(), 1300); } }; o.append(b); }); };
    ask(); clearInterval(tick); tick = setInterval(() => { if (!z.isConnected) return clearInterval(tick); t--; $('.tm').textContent = t + ' s'; $('.bz .meter i').style.width = t / 60 * 100 + '%'; if (t <= 0) { clearInterval(tick); const rec = n > (Store.d.best[key] || 0); if (rec) { Store.d.best[key] = n; Store.save(); } z.innerHTML = `<p class="big" style="font-size:40px">${n} right</p><p>${rec ? 'A new personal best.' : `Your best is ${Store.d.best[key]}.`}</p>${bad.length ? `<p style="margin-top:10px">Look again at: <b>${[...new Set(bad)].join(', ')}</b></p>` : ''}<p style="margin-top:16px"><button class="btn go2">Play again</button></p>`; $('.go2').onclick = start; if (rec) confetti(z); } }, 1000);
  };
  $('.go2').onclick = start;
}

/* routing */
function route() {
  if (stage) { stage.destroy(); stage = null; } clearInterval(tick); P.keys = null; closeMenus();
  const [p, ...r] = (location.hash.slice(1) || 'home').split('-'); (typeof P[p] === 'function' ? P[p] : P.home)(r.join('-')); score(); scrollTo(0, 0);
  const t = $('h1', main); document.title = (p && p !== 'home' && t ? t.textContent + ' | ' : '') + 'HCI Workshop';
}
function closeMenus() { $$('.mi>button').forEach(b => b.setAttribute('aria-expanded', false)); $$('.pull').forEach(p => p.hidden = true); }
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { const h = '#' + g.dataset.go; if (location.hash === h) route(); else location.hash = h; return; }
  const m = e.target.closest('.mi>button'); if (m) { const open = m.getAttribute('aria-expanded') === 'true'; closeMenus(); $('.tree')?.classList.remove('open'); if (!open) { m.setAttribute('aria-expanded', true); m.nextElementSibling.hidden = false; } return; }
  if (e.target.closest('#burger')) { closeMenus(); const t = $('.tree'); if (t) t.classList.toggle('open'); else { location.hash = '#learn-' + (Store.d.last || LESSONS[0].id); setTimeout(() => $('.tree')?.classList.add('open'), 60); } return; }
  if (!e.target.closest('.pull')) closeMenus();
});
/* The menu bar practises Step 4: Alt + letter, arrow keys, Esc */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMenus(); $('.tree')?.classList.remove('open'); }
  const pull = e.target.closest?.('.mi'); if (pull && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { const b = $$('button', pull); let i = b.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1); if (b[0].getAttribute('aria-expanded') !== 'true') b[0].click(); b[(i + b.length) % b.length].focus(); e.preventDefault(); return; }
  if (P.keys) P.keys(e);
});
$('.brand svg').outerHTML = PICO;
addEventListener('hashchange', route); route();
