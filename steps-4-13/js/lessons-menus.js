/* Step 4: menus and navigation (Steps deck, slides 1 to 27) */
const STEPS = [
  [4, 'menu', 'Menus and navigation', 'Develop system menus and navigation', 'How do users find their way?'],
  [5, 'win', 'Windows', 'Select the appropriate kind of windows', 'What does each thing open in?'],
  [6, 'ctl', 'Device controls', 'Select the proper device-based controls', 'What is in the user\'s hand? Mouse, finger, pen.'],
  [7, 'ctl', 'Screen controls', 'Choose the proper screen-based controls', 'What is on the glass? Buttons, boxes, lists.'],
  [8, 'msg', 'Text and messages', 'Write clear text and messages', 'What does the screen say?'],
  [9, 'msg', 'Feedback', 'Provide effective feedback, guidance and assistance', 'How does it answer and help?'],
  [10, 'look', 'International and accessible', 'Provide effective internationalization and accessibility', 'Does it work for everyone, everywhere?'],
  [11, 'look', 'Graphics and icons', 'Create meaningful graphics, icons and images', 'Do the pictures mean something?'],
  [12, 'look', 'Colors', 'Choose the proper colors', 'Do the colors help or decorate?'],
  [13, 'look', 'Layout', 'Organize and layout windows', 'Is everything in the right place and amount?']
];

lesson({
  id: 'roadmap', g: 'menu', step: 4, short: 'Road map: Steps 4 to 13', title: 'The road map from Step 4 to Step 13',
  idea: 'Ten design decisions, made in order. First how people move around, then windows, controls and words, and last of all the look.',
  turn: 'Tap any station to see what that step decides.',
  build(d, api) {
    d.innerHTML = `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:14px"><div class="mw cartoon" style="padding:8px 14px;border-radius:18px"><i>“Can’t you do anything right?”</i></div><span class="muted" style="flex:1;min-width:200px">What a badly designed computer seems to think about its user (the slide 1 cartoon).</span></div><div class="road" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(max(94px,17%),1fr));gap:10px"></div>`;
    STEPS.forEach(([n, g, s, full, q]) => {
      const b = el(`<button class="mw" data-g="${g}" data-s="${n}" style="padding:10px 3px;font-size:15px;line-height:1.2;text-align:center;border-bottom:8px solid var(--c)"><span class="big" style="display:block;font-size:34px;color:var(--c)">${n}</span>${s}</button>`);
      b.onclick = () => { $$('.road button', d).forEach(x => x.style.background = x === b ? 'var(--sun)' : ''); api.say(`<b>Step ${n}: ${full}.</b> ${q}`); };
      $('.road', d).append(b);
    });
  },
  show: [['.cartoon', 'The deck opens with a cartoon of a computer blaming its user. These ten steps are how you <b>avoid</b> building that.', false],
    ...STEPS.map(([n, , , full, q]) => [`[data-s="${n}"]`, `<b>Step ${n}: ${full}.</b> ${q}`])],
  notes: [['A1', '<b>Steps for constructing user interfaces, Step 4 to Step 13.</b> The cartoon shows a computer thinking “Can’t you do anything right?” about the person using it.']],
  hook: { line: '<b>M</b>y <b>W</b>ise <b>D</b>ad <b>S</b>ays: <b>T</b>ake <b>F</b>ive <b>I</b>ced <b>G</b>reen <b>C</b>offees <b>L</b>ater', list: [['M', 'Menus (4)'], ['W', 'Windows (5)'], ['D', 'Device-based controls (6)'], ['S', 'Screen-based controls (7)'], ['T', 'Text and messages (8)'], ['F', 'Feedback, guidance, assistance (9)'], ['I', 'Internationalization and accessibility (10)'], ['G', 'Graphics, icons, images (11)'], ['C', 'Colors (12)'], ['L', 'Layout of windows (13)']] },
  extra: '<p>Building a café ordering app? You decide the menu structure (4) long before you pick the brown (12). Painting first and planning later means repainting.</p>',
  check: ['Which step comes straight after choosing the kind of windows (Step 5)?', ['Selecting device-based controls', 'Choosing the proper colors', 'Writing clear text and messages', 'Developing system menus'], 'Menus (4), Windows (5), then Device controls (6): “My Wise Dad”.'],
  more: [['Step 12 is about…', ['Choosing the proper colors', 'Laying out windows', 'Creating icons and images', 'Giving feedback'], 'Graphics 11, Colors 12, Layout 13: “Green Coffees Later”.'],
    ['What does Step 13 ask you to do?', ['Organize and layout windows', 'Select the kind of windows', 'Develop system menus', 'Provide accessibility'], 'Careful: Step 5 selects the kind of window. Step 13 arranges what is inside it.']],
  cards: [['Name Steps 4 to 13 in order', 'Menus, Windows, Device controls, Screen controls, Text and messages, Feedback, Internationalization and accessibility, Graphics, Colors, Layout'], ['Step 5 or Step 13: which one lays windows out?', 'Step 13 organizes and lays out windows. Step 5 selects the appropriate kind of window.']]
});

lesson({
  id: 'topics', g: 'menu', step: 4, short: 'Seven menu topics', title: 'Step 4 in seven topics',
  idea: 'Step 4 is “develop system menus and navigation”. These seven topics are its table of contents.',
  turn: 'Tap a topic on the café board to see what it looks like in real life.',
  build(d, api) {
    const T = [['Task-related organization', 'Group items the way the customer thinks: hot, cold, food.', 'Hot | Cold | Food'], ['Single menus', 'One question, one set of choices.', 'Size: S M L'], ['Combinations of multiple menus', 'One menu leads to another.', 'Drinks > Coffee > Latte'], ['Content organization', 'Sensible grouping, order and wording inside each menu.', 'Most popular first'], ['Fast movement through menus', 'Shortcuts for regulars who know what they want.', '“The usual?” Ctrl+U'], ['Data entry with menus', 'Choosing instead of typing: forms, lists, dialog boxes.', 'Pick a pickup time'], ['Audio menus and small displays', 'Phone menus you hear, and menus on tiny screens.', '“Press 1 for coffee”']];
    d.innerHTML = `<div class="g2"><div class="lst tl" style="background:#fff">${T.map((t, i) => `<button data-i="${i}"><span>${i + 1}. ${t[0]}</span></button>`).join('')}</div><div class="mw" style="background:var(--ink);color:#fff;display:grid;place-items:center;text-align:center;min-height:210px;padding:16px"><div class="bd"><p class="big">Café board</p><p>Seven ideas, one menu</p></div></div></div>`;
    $$('.tl button', d).forEach((b, i) => b.onclick = () => { $$('.tl button', d).forEach(x => x.classList.toggle('on', x === b)); $('.bd', d).innerHTML = `<p class="big pop" style="color:var(--sun);font-size:29px">${T[i][2]}</p><p style="margin-top:8px">${T[i][0]}</p>`; api.say(`<b>${T[i][0]}.</b> ${T[i][1]}`); });
  },
  show: ['Task-related organization: group by what the user is doing.', 'Single menus: one question, one answer list.', 'Combinations of multiple menus: menus that open menus.', 'Content organization: grouping, order and wording.', 'Fast movement: shortcuts for regulars.', 'Data entry with menus: choose instead of type.', 'Audio menus and menus for small displays: “press 1”, and tiny screens.'].map((t, i) => [`.tl button[data-i="${i}"]`, t.replace(/^([^:]+)/, '<b>$1</b>')]),
  notes: [['A2', '<b>Step 4: develop system menus and navigation</b><ul><li>Task-related organization</li><li>Single menus</li><li>Combinations of multiple menus</li><li>Content organization</li><li>Fast movement through menus</li><li>Data entry with menus</li><li>Audio menus and menus for small displays</li></ul>']],
  hook: { line: '<b>T</b>he <b>S</b>mart <b>C</b>at <b>C</b>arefully <b>F</b>inds <b>D</b>elicious <b>A</b>nchovies', list: [['T', 'Task-related organization'], ['S', 'Single menus'], ['C', 'Combinations of multiple menus'], ['C', 'Content organization'], ['F', 'Fast movement through menus'], ['D', 'Data entry with menus'], ['A', 'Audio menus and small displays']] },
  extra: '<p>The slide only lists the names. The café examples in the demo are added here to give each name a picture you can hold on to.</p>',
  check: ['A bank’s phone line says “press 1 for your balance”. Which Step 4 topic is that?', ['Audio menus', 'Data entry with menus', 'Single icon menus', 'Content organization'], 'You hear the choices, so it is an audio menu. It sits with menus for small displays.'],
  cards: [['Seven topics of Step 4', 'Task-related organization, Single menus, Combinations of multiple menus, Content organization, Fast movement, Data entry with menus, Audio menus and small displays']]
});

lesson({
  id: 'task', g: 'menu', step: 4, short: 'Task-related organization', title: 'Organize menus around the task',
  idea: 'A good menu is sensible, comprehensible, memorable, convenient, and arranged around what the user came to do.',
  turn: 'Race yourself. Start the messy menu, find the item, then do the same on the organized one.',
  build(d, api) {
    const A = { 'Hot drinks': ['Espresso', 'Flat white', 'Karak tea', 'Hot chocolate'], 'Cold drinks': ['Iced latte', 'Mint lemonade', 'Cold brew', 'Mango smoothie'], 'Food': ['Cheese toast', 'Date cake', 'Falafel wrap', 'Cookie'] };
    const mess = ['Cookie', 'Espresso', 'Falafel wrap', 'Cold brew', 'Date cake', 'Karak tea', 'Iced latte', 'Cheese toast', 'Hot chocolate', 'Mango smoothie', 'Flat white', 'Mint lemonade'];
    d.innerHTML = `<div class="g2">${[['m', 'Messy menu', 'Mint lemonade'], ['o', 'Organized menu', 'Iced latte']].map(([k, t, g]) => `<div class="mw ${k}"><div class="mt"><span>${t}</span></div><div class="mb"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span>Find: <b>${g}</b></span><button class="b go1">Start</button></div><div class="its" style="min-height:196px"></div></div></div>`).join('')}</div>
      <div style="margin-top:14px;display:grid;gap:6px" class="res"></div>`;
    const R = {};
    const bars = () => { const mx = Math.max(...Object.values(R).map(r => r.t), 1); $('.res', d).innerHTML = [['m', 'Messy'], ['o', 'Organized']].filter(([k]) => R[k]).map(([k, n]) => `<div style="display:grid;grid-template-columns:90px 1fr;gap:8px;align-items:center"><span>${n}</span><div style="background:${k === 'm' ? 'var(--no)' : 'var(--ok)'};color:#fff;border-radius:4px;padding:2px 10px;width:${Math.max(48, R[k].t / mx * 100)}%;min-width:210px">${R[k].t.toFixed(1)} s think time, ${R[k].e} ${R[k].e === 1 ? 'error' : 'errors'}</div></div>`).join(''); };
    const set = (k, goal, html) => {
      const box = $('.' + k, d);
      $('.go1', box).onclick = () => {
        const t0 = performance.now(); let e = 0; $('.its', box).innerHTML = html; $('.go1', box).disabled = true; api.say(`Menu shown, so the <b>think time</b> clock is running. Find ${goal}.`);
        $$('.its button', box).forEach(b => b.onclick = () => {
          if (b.textContent === goal) { R[k] = { t: (performance.now() - t0) / 1000, e }; b.classList.add('on'); $$('.its button', box).forEach(x => x.disabled = true); $('.go1', box).disabled = false; $('.go1', box).textContent = 'Again'; bars(); api.say(R.m && R.o ? (R.o.t < R.m.t ? '<b>Faster on the organized menu.</b> Same items, better grouping.' : 'Close race. Try again without remembering where the item was.') : `Found in <b>${R[k].t.toFixed(1)} seconds</b>. Now try the other menu.`); }
          else { e++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 300); }
        });
      };
    };
    const bt = x => `<button class="b" data-i="${x}" style="margin:3px;font-size:15px;padding:3px 9px">${x}</button>`;
    set('m', 'Mint lemonade', mess.map(bt).join(''));
    set('o', 'Iced latte', Object.entries(A).map(([h, l]) => `<div style="margin-bottom:6px"><b style="color:var(--c)">${h}</b><br>${l.map(bt).join('')}</div>`).join(''));
  },
  show: [['.m .go1', 'The moment the menu appears, <b>user think time</b> starts. It ends when the user selects an item.'], ['.m [data-i="Falafel wrap"]', 'No groups, so the eye has to read everything…', false], ['.m [data-i="Hot chocolate"]', '…and everything again…', false], ['.m [data-i="Mint lemonade"]', 'Found it, slowly.'], ['.o .go1', 'Same items, grouped by what the customer wants.'], ['.o [data-i="Iced latte"]', 'Cold drinks, iced latte. Straight there.'], ['.res', '<b>Three wins:</b> users are confident, error rates drop, think time drops.', false]],
  notes: [['A3', 'The <b>primary goal</b> for menu designers is a <b>sensible, comprehensible, memorable and convenient</b> organization relevant to the user’s task.<br>With meaningful organization of menu items:<ul><li>Users will be <b>confident</b> in making their selections</li><li><b>Error rates</b> will be reduced</li><li>User <b>think time</b> (time from menu presentation to the user’s selection of an item) will be reduced</li></ul>The key to menu-structure design is first to consider the <b>task-related objects and actions</b>.']],
  hook: { line: 'Good menus <b>CET</b> users free', list: [['C', 'Confidence goes up'], ['E', 'Errors go down'], ['T', 'Think time goes down']], tip: 'Four goal words: <b>S</b>ensible, <b>C</b>omprehensible, <b>M</b>emorable, <b>C</b>onvenient: “<b>S</b>erve <b>C</b>offee, <b>M</b>ake <b>C</b>ake”.' },
  extra: '<p><b>Objects and actions first.</b> In a music app the objects are songs and playlists, and the actions are play, add and share. Menus built from those feel obvious.</p>',
  check: ['What exactly is “user think time”?', ['Time from the menu appearing to the user selecting an item', 'Time the system needs to open the menu', 'Time the user spends learning the whole application', 'Time between two error messages'], 'It starts at menu presentation and stops at the user’s selection.'],
  more: [['What should a menu designer consider first?', ['The task-related objects and actions', 'The colors of the menu bar', 'How many items fit on one screen', 'The order the programmers built the features'], 'Slide 3 calls this the key to menu-structure design.'], ['Which is NOT one of the three benefits of meaningful menu organization?', ['The program needs less memory', 'Error rates are reduced', 'Users are confident in their selections', 'Think time is reduced'], 'Confidence, Errors, Think time: CET.']],
  cards: [['User think time', 'Time from menu presentation to the user’s selection of an item'], ['Primary goal of a menu designer', 'A sensible, comprehensible, memorable and convenient organization relevant to the user’s task'], ['Three results of meaningful menu organization', 'Confident selections, lower error rates, less think time']]
});

const S4 = {
  single: { t: 'Single menu', N: { a: [350, 130, 'Menu', 120, 50] }, E: [], say: '<b>Single menu.</b> One menu, one decision, finished.' },
  linear: { t: 'Linear sequence', N: { a: [110, 130, 'Menu 1'], b: [270, 130, 'Menu 2'], c: [430, 130, 'Menu 3'], d: [590, 130, 'Menu 4'] }, E: [['a', 'b'], ['b', 'c'], ['c', 'd']], say: '<b>Linear sequence.</b> One menu after another in a fixed order, like a checkout.' },
  tree: { t: 'Tree', N: { a: [350, 30, 'Top'], b: [150, 105, 'B'], c: [350, 105, 'C'], d: [550, 105, 'D'], e: [80, 180, 'E'], f: [220, 180, 'F'], g: [350, 180, 'G'], h: [480, 180, 'H'], i: [620, 180, 'I'], j: [80, 255, 'J'], k: [220, 255, 'K'] }, E: [['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f'], ['c', 'g'], ['d', 'h'], ['d', 'i'], ['e', 'j'], ['e', 'k']], say: '<b>Tree structure.</b> Every item has exactly one parent, so there is one path to each place.' },
  acyc: { t: 'Acyclic network', N: { a: [350, 30, 'Top'], b: [150, 105, 'B'], c: [350, 105, 'C'], d: [550, 105, 'D'], e: [80, 180, 'E'], f: [220, 180, 'F'], g: [350, 180, 'G'], h: [480, 180, 'H'], i: [620, 180, 'I'], j: [80, 255, 'J'], k: [220, 255, 'K'], l: [350, 255, 'L'] }, E: [['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f'], ['c', 'f'], ['c', 'g'], ['d', 'h'], ['d', 'i'], ['c', 'h'], ['e', 'j'], ['f', 'j'], ['f', 'k'], ['g', 'k'], ['g', 'l']], say: '<b>Acyclic network.</b> Some items have two parents, so there is more than one way down. You still cannot loop back.' },
  cyc: { t: 'Cyclic network', N: { a: [350, 30, 'Top'], b: [150, 105, 'B'], c: [350, 105, 'C'], d: [550, 105, 'D'], e: [80, 180, 'E'], f: [220, 180, 'F'], g: [350, 180, 'G'], h: [480, 180, 'H'], i: [620, 180, 'I'], j: [80, 255, 'J'], k: [220, 255, 'K'] }, E: [['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f'], ['c', 'g'], ['d', 'h'], ['d', 'i'], ['e', 'j'], ['e', 'k'], ['i', 'a', -70], ['j', 'b', 130]], say: '<b>Cyclic network.</b> Some links go back up, so you can travel in circles.' },
  pages: { t: 'Linear pages', N: { a: [70, 35, 'Home'], b: [180, 80, 'Page 2'], c: [290, 125, 'Page 3'], d: [400, 170, 'Page 4'], e: [510, 215, 'Page 5'], f: [620, 260, 'Page 6'] }, E: [['a', 'b', 0, 1], ['b', 'c', 0, 1], ['c', 'd', 0, 1], ['d', 'e', 0, 1], ['e', 'f', 0, 1]], say: '<b>Linear information structure.</b> Home, then page 2, 3, 4, 5, 6. Like turning the pages of a book.' },
  ctx: { t: 'Contextual pages', N: { a: [90, 50, 'Home'], b: [300, 85, 'Page %'], c: [540, 65, 'Page @'], d: [130, 205, 'Page E'], e: [370, 255, 'Page *'], f: [600, 205, 'Page 6'] }, E: [['a', 'c', -18, 1], ['a', 'd', 20, 1], ['d', 'e', -14, 1], ['b', 'e', 30, 1], ['c', 'e', 20, 1], ['e', 'f', -20, 1]], say: '<b>Contextual information structure.</b> Links follow related content, in any direction. Like wandering through an online encyclopedia.' }
};
lesson({
  id: 'struct', g: 'menu', step: 4, short: 'Menu structures', title: 'Five menu structures and two page structures',
  idea: 'Menus can stand alone, line up, branch, or form a web. The difference is how many ways lead to each place, and whether you can go round in circles.',
  turn: 'Pick a structure, then tap linked boxes to travel through it.',
  build(d, api) {
    const seg = el('<div class="seg" style="margin-bottom:10px"></div>'), box = el('<div></div>');
    Object.entries(S4).forEach(([k, s]) => {
      const b = el(`<button data-k="${k}">${s.t}</button>`);
      b.onclick = () => {
        $$('button', seg).forEach(x => x.setAttribute('aria-pressed', x === b)); box.innerHTML = ''; api.say(s.say);
        const ok = (a, c) => s.E.some(e => (e[0] === a && e[1] === c) || (e[3] && e[1] === a && e[0] === c));
        const g = graph(box, { nodes: s.N, edges: s.E, W: 700, H: 285, w: 88, h: 36, click(id, g) { if (id === g.at) return; if (ok(g.at, id)) { const f = g.at; g.cur(id); g.hot(f, id); if (!g.edge(f, id)) g.hot(id, f); api.say(`Moved from <b>${s.N[f][2]}</b> to <b>${s.N[id][2]}</b>.${s.E.some(e => e[0] === id || (e[3] && e[1] === id)) ? '' : ' Dead end: no links onward. Pick the structure again to restart.'}`); } else api.say(`There is <b>no link</b> from ${s.N[g.at][2]} to ${s.N[id][2]}. Follow the arrows.`); } });
        g.cur('a'); d.g = g;
      };
      seg.append(b);
    });
    d.append(seg, box); seg.firstChild.click(); api.say(this.turn);
    d.walk = async path => { for (const n of path) { d.g.node(n).dispatchEvent(new MouseEvent('click', { bubbles: true })); await api.wait(650); } };
  },
  show: Object.entries({ single: [], linear: ['b', 'c', 'd'], tree: ['b', 'e', 'k'], acyc: ['c', 'f', 'j'], cyc: ['d', 'i', 'a'], pages: ['b', 'c', 'd', 'e', 'f'], ctx: ['c', 'e', 'b'] }).map(([k, p]) => [`.seg [data-k="${k}"]`, S4[k].say, async (b, api) => { b.click(); await api.wait(700); await api.demo.walk(p); api.say(S4[k].say); }]),
  notes: [['A4', 'Task-related menu organization, five shapes:<ul><li><b>Single menus</b>: one box</li><li><b>Linear sequence</b>: boxes in a row</li><li><b>Tree structure</b>: branches, one parent each</li><li><b>Acyclic network</b>: more than one parent, no loops</li><li><b>Cyclic network</b>: links that loop back</li></ul>'], ['A5', '<b>Linear information structure</b>: Home, Page 2, Page 3, Page 4, Page 5, Page 6, one after the other.'], ['A6', '<b>Contextual information structure</b>: Home, Page %, Page @, Page E, Page * and Page 6 linked by meaning, not by number. That is why the pages have odd names: there is no order.']],
  hook: { line: '<b>S</b>ome <b>L</b>azy <b>T</b>urtles <b>A</b>void <b>C</b>ycling', list: [['S', 'Single'], ['L', 'Linear sequence'], ['T', 'Tree'], ['A', 'Acyclic network'], ['C', 'Cyclic network']], tip: 'A-cyclic means “no cycle”, like a-typical means “not typical”. A cycle is a wheel: it comes back round.' },
  extra: '<p>Linear: an airline check-in. Tree: folders on your laptop. Acyclic network: a shop where “sports socks” sits under both Sport and Socks. Cyclic and contextual: Wikipedia links.</p>',
  check: ['Two different parents lead to the same menu, but you can never loop back up. Which structure?', ['Acyclic network', 'Cyclic network', 'Tree structure', 'Linear sequence'], 'More than one parent makes it a network. No loop makes it acyclic.'],
  more: [['In which structure does every item have exactly one parent?', ['Tree structure', 'Acyclic network', 'Cyclic network', 'Contextual structure'], 'One parent each means one path to each place: a tree.'], ['An online encyclopedia where articles link to related articles in every direction is…', ['a contextual information structure', 'a linear information structure', 'a single menu', 'a linear sequence'], 'Links follow meaning, not page numbers.']],
  cards: [['Five menu structures', 'Single, linear sequence, tree, acyclic network, cyclic network'], ['Tree or acyclic network: what is the difference?', 'In a tree each item has one parent. In an acyclic network an item can have several parents, but there are still no loops.'], ['Linear or contextual information structure?', 'Linear: pages in a fixed order. Contextual: pages linked by related content, any direction.']]
});

lesson({
  id: 'single', g: 'menu', step: 4, short: 'Binary, radio, check box', title: 'Single menus: binary, radio buttons, check boxes',
  idea: 'A single menu asks one question. The control you use tells the user how many answers are allowed.',
  turn: 'Order something. Try to choose two sizes, then two extras.',
  build(d, api) {
    d.innerHTML = `<div class="g2"><div style="display:grid;gap:12px">
      <fieldset class="mw bin2" style="padding:8px 14px 12px"><legend><b>Takeaway?</b></legend><div class="seg"><button data-v="Yes" aria-pressed="false">Yes</button><button data-v="No" aria-pressed="false">No</button></div></fieldset>
      <fieldset class="mw" style="padding:8px 14px 12px"><legend><b>Size</b></legend>${['Small', 'Medium', 'Large'].map(x => `<label class="r${x}" style="margin-right:14px"><input type="radio" name="sz" value="${x}"> ${x}</label>`).join('')}</fieldset>
      <fieldset class="mw" style="padding:8px 14px 12px"><legend><b>Extras</b></legend>${['Oat milk', 'Caramel', 'Extra shot'].map((x, i) => `<label class="c${i}" style="margin-right:14px"><input type="checkbox" value="${x}"> ${x}</label>`).join('')}</fieldset></div>
      <div class="mw" style="padding:16px;font-family:var(--px);font-size:20px;min-height:180px"><p>Receipt</p><hr style="margin:8px 0"><div class="rc"></div></div></div>`;
    let tk = '';
    const up = () => { const s = $('input[type=radio]:checked', d), c = $$('input[type=checkbox]:checked', d); $('.rc', d).innerHTML = `<p>${s ? s.value : '(no size)'} latte</p>${c.map(x => `<p>+ ${x.value}</p>`).join('')}<p>${tk ? (tk === 'Yes' ? 'To go' : 'For here') : ''}</p>`; };
    $$('.bin2 button', d).forEach(b => b.onclick = () => { tk = b.dataset.v; $$('.bin2 button', d).forEach(x => x.setAttribute('aria-pressed', x === b)); up(); api.say('<b>Binary menu:</b> only two choices, such as yes or no, true or false.'); });
    $$('input[type=radio]', d).forEach(r => r.onchange = () => { up(); api.say(`<b>Radio buttons:</b> ${r.value} is in, so the others popped out. One item only.`); });
    $$('input[type=checkbox]', d).forEach(r => r.onchange = () => { up(); const n = $$('input[type=checkbox]:checked', d).length; api.say(`<b>Check boxes:</b> ${n} ticked. Each one is independent, so one or more is fine.`); });
    up();
  },
  show: [['.bin2 [data-v=Yes]', '<b>Binary menu</b>, the simplest case: yes or no.'], ['.rSmall input', '<b>Radio button:</b> Small.'], ['.rLarge input', 'Now Large, and Small lets go. <b>Only one</b> can stay in.'], ['.c0 input', '<b>Check box:</b> oat milk.'], ['.c2 input', 'And an extra shot. Both stay. <b>One or more</b> is allowed.'], ['.rc', 'The shape of the control told you the rule before you read a word.', false]],
  notes: [['A7', 'Single menus may require users to choose between <b>two or more items</b>, or may allow <b>multiple selections</b>.<ul><li>The simplest case is a <b>binary menu</b>, for example true-false, male-female or yes-no</li><li>Single menus often have more than two items</li><li><b>Radio buttons</b> support <b>single-item</b> selection from a multiple-item menu</li><li><b>Check boxes</b> allow the selection of <b>one or more</b> items</li></ul>']],
  hook: { line: 'Radio: one station. Check list: tick away.', list: [['Binary', 'Two choices, like a light switch'], ['Radio', 'An old car radio: press one button and the last one pops out'], ['Check', 'A shopping list: tick as many as you need']], tip: 'Round holds one. Square can share.' },
  extra: '<p>“Which payment method?” needs radio buttons. “Which toppings?” needs check boxes. Using check boxes for payment would let someone pay twice.</p>',
  check: ['“Which days can you work?” Students may pick several. Use…', ['Check boxes', 'Radio buttons', 'A binary menu', 'A slider'], 'One or more selections means check boxes.'],
  more: [['What is the simplest kind of single menu?', ['A binary menu', 'A radio button menu', 'A check box menu', 'A pull-down menu'], 'Two choices only: true-false or yes-no.'], ['A quiz question has five options and exactly one right answer. Use…', ['Radio buttons', 'Check boxes', 'A palette', 'A spin box'], 'Single-item selection from several items.']],
  cards: [['Binary menu', 'The simplest single menu: two choices, such as true-false or yes-no'], ['Radio buttons support…', 'Single-item selection from a multiple-item menu'], ['Check boxes allow…', 'The selection of one or more items in a menu']]
});

lesson({
  id: 'museum', g: 'menu', step: 4, short: 'Menu museum', title: 'The menu museum: four real single menus',
  idea: 'The same idea, “choose from a list”, in four famous costumes. These are the picture-only slides, rebuilt so you can use them.',
  turn: 'Visit each exhibit and operate it.',
  build(d, api) {
    tabbed(d, api, [
      ['Drop-down list', b => {
        b.innerHTML = `<div style="position:relative;max-width:300px;min-height:215px"><button class="in1 dd" style="width:100%;text-align:left;display:flex;justify-content:space-between"><span>Select a Tutorial...</span><span>▼</span></button><div class="lst dl" hidden>${['Screen Output', 'Objects and Events', 'Core Language', 'DOM and DHTML', 'Animation'].map((x, i) => `<button data-i="${i + 1}">${i + 1} - ${x}</button>`).join('')}</div></div>`;
        $('.dd', b).onclick = () => { $('.dl', b).hidden = !$('.dl', b).hidden; api.say('Closed, it takes one line. <b>Open, it shows all five</b> tutorials.'); };
        $$('.dl button', b).forEach(x => x.onclick = () => { $('.dd span', b).textContent = x.textContent; $('.dl', b).hidden = true; api.say(`Tutorial <b>${x.dataset.i}</b> chosen and the list folded away. Good when space is tight.`); });
      }],
      ['Edit menu', b => {
        const I = [['Undo', 'Ctrl+Z', 1], ['Repeat', 'Ctrl+Y', 0], 0, ['Cut', 'Ctrl+X', 0], ['Copy', 'Ctrl+C', 0], ['Paste', 'Ctrl+V', 1], ['Paste Special...', '', 1], ['Paste as Hyperlink', '', 1], 0, ['Select All', 'Ctrl+A', 1], ['Find...', 'Ctrl+F', 1]];
        b.innerHTML = `<div class="lst" style="max-width:320px">${I.map(i => i ? `<button class="${i[0].split(/[ .]/)[0].toLowerCase()}" ${i[2] ? '' : 'aria-disabled="true" style="color:#69738c"'}><span>${i[0]}</span><span>${i[1]}</span></button>` : '<hr>').join('')}</div>`;
        $$('button', b).forEach((x, n) => { const i = I.filter(Boolean)[n]; x.onclick = () => api.say(i[2] ? `<b>${i[0]}</b> works now. ${i[1] ? `Experts press ${i[1]} and never open this menu.` : i[0].includes('...') ? 'The dots promise a dialog box.' : ''}` : `<b>${i[0]}</b> is gray: not available now, because nothing is selected. It stays in its place so you still learn where it lives.`); });
      }],
      ['Cascade and download', b => {
        b.innerHTML = `<div class="g2"><div style="display:flex;align-items:flex-start;min-height:200px"><div class="lst" style="flex:1">${['Spelling and Grammar...', 'Word Count...', 'Track Changes', 'Letters and Mailings ▸', 'Macro ▸', 'Options...'].map((x, i) => `<button data-i="${i}">${x}</button>`).join('')}</div><div class="lst sub" style="flex:1;margin-top:84px" hidden>${['Mail Merge Wizard...', 'Envelopes and Labels...', 'Letter Wizard...'].map(x => `<button>${x}</button>`).join('')}</div></div>
          ${mw('<span class="pc">0% of file.zip</span>', `<p>Saving: file.zip</p><div class="meter" style="margin:6px 0"><i></i></div><p class="lf">Time left: 24 sec</p><label class="cl"><input type="checkbox" checked> Close this box when done</label><div class="row" style="margin-top:8px"><button class="b op" disabled style="opacity:.5">Open</button><button class="b st2">Start</button></div>`)}</div>`;
        $$('.lst [data-i]', b).forEach(x => x.onclick = () => { const s = x.dataset.i === '3'; $('.sub', b).hidden = !s; $$('.lst [data-i]', b).forEach(y => y.classList.toggle('on', y === x)); api.say(s ? 'The small arrow opened a <b>second menu</b> beside the first.' : `<b>${x.textContent}</b> chosen.`); });
        $$('.sub button', b).forEach(x => x.onclick = () => api.say(`<b>${x.textContent}</b> The dots mean a dialog box comes next.`));
        $('.st2', b).onclick = () => { let p = 0; $('.st2', b).disabled = true; const id = api.every(() => { p = Math.min(100, p + 4); if (!$('.meter i', b)) return clearInterval(id); $('.meter i', b).style.width = p + '%'; $('.pc', b).textContent = p + '% of file.zip'; $('.lf', b).textContent = p < 100 ? `Time left: ${Math.ceil((100 - p) / 4)} sec` : 'Done'; if (p === 100) { clearInterval(id); $('.op', b).disabled = false; $('.op', b).style.opacity = 1; $('.st2', b).disabled = false; } }, 120); api.say('One small box holds a <b>check box</b>, a <b>progress bar</b> and <b>buttons</b>. Open stays gray until there is something to open.'); };
      }],
      ['Boot menu', b => {
        const O = ['Safe Mode', 'Safe Mode with Networking', 'Safe Mode with Command Prompt', 'Enable Boot Logging', 'Debugging Mode', 'Start Normally']; let i = 0;
        b.innerHTML = `<div class="boot" tabindex="0" style="background:#000;color:#ccc;font:15px/1.5 Consolas,Menlo,monospace;padding:14px;border-radius:6px"><p style="background:#ccc;color:#000;text-align:center">Advanced Boot Options</p><p>Use the arrow keys to highlight your choice.</p><div class="ol" style="margin:8px 0 8px 20px"></div><p style="background:#ccc;color:#000;display:flex;justify-content:space-between;padding:0 8px"><span>ENTER=Choose</span><span>ESC=Cancel</span></p></div><div class="row" style="margin-top:8px"><button class="b up">Up</button><button class="b dn">Down</button><button class="b en">Enter</button></div>`;
        const dr = () => $('.ol', b).innerHTML = O.map((x, k) => `<p><span style="${k === i ? 'background:#ccc;color:#000' : ''};padding:0 8px">${x}</span></p>`).join('');
        const mv = n => { i = (i + n + O.length) % O.length; dr(); api.say('No mouse here at all. <b>Arrow keys</b> move the highlight, Enter chooses.'); }, en = () => api.say(`<b>${O[i]}</b> chosen with the keyboard alone. Still a single menu: one list, one choice.`);
        $('.up', b).onclick = () => mv(-1); $('.dn', b).onclick = () => mv(1); $('.en', b).onclick = en;
        $('.boot', b).onkeydown = e => { if (e.key === 'ArrowDown') mv(1); else if (e.key === 'ArrowUp') mv(-1); else if (e.key === 'Enter') en(); else return; e.preventDefault(); }; dr();
      }]]);
  },
  show: [['[data-t="0"]', 'Exhibit 1: the <b>drop-down list</b>.'], ['.dd', 'Closed it takes one line. Click and it opens.'], ['.dl [data-i="5"]', 'Choose 5, Animation, and it folds away.'], ['[data-t="1"]', 'Exhibit 2: the <b>Edit menu</b> of an office program.'], ['.copy', 'Copy is <b>gray</b>: nothing is selected, so it cannot work right now.', false], ['.paste', 'Paste works, and shows its shortcut <b>Ctrl+V</b> on the right.', false], ['[data-t="2"]', 'Exhibit 3: a menu that opens a menu, and a download box.'], ['.lst [data-i="3"]', 'An arrow means a <b>cascading</b> menu opens at the side.'], ['.st2', 'The box reports progress and time left while you wait.'], ['[data-t="3"]', 'Exhibit 4: the text-only <b>boot menu</b>.'], ['.dn', 'Arrow keys move the highlight.'], ['.en', 'Enter chooses. A menu does not need a mouse.']],
  notes: [['A8', 'A <b>drop-down menu</b>, “Select a Tutorial...”, shown closed and open, with five numbered choices (1 Screen Output, 2 Objects and Events, 3 Core Language, 4 DOM and DHTML, 5 Animation).'], ['A9', 'An <b>Edit pull-down menu</b>: available items in black, unavailable ones in gray, keyboard shortcuts on the right, dots after items that open a dialog.'], ['A10', 'A <b>cascading menu</b> in a word processor (Tools, then Letters and Mailings, then Envelopes and Labels), and a <b>download box</b> with a progress bar, time left, a check box and buttons.'], ['A11', 'A <b>menu-driven interface</b>: the Advanced Boot Options screen, used with arrow keys, Enter and Esc.']],
  hook: { line: 'Read the tiny signs', list: [['▼', 'A list is folded up here'], ['▸', 'Another menu opens at the side'], ['...', 'A dialog box will ask for more'], ['gray', 'Not available right now'], ['Ctrl+', 'The expert’s shortcut']] },
  extra: '<p>Why gray out instead of hiding? If items vanished, the menu would change shape every time and you could never memorize positions.</p>',
  check: ['In an Edit menu, “Copy” is gray. What does that tell the user?', ['It is not available at the moment', 'It opens a dialog box', 'It opens another menu', 'It is the default choice'], 'Gray means unavailable now. It keeps its place so the menu stays familiar.'],
  more: [['The boot options screen shows that menu-driven interfaces…', ['can be used with only a keyboard', 'always need a mouse', 'must contain icons', 'need a window system'], 'Arrow keys highlight and Enter chooses.']],
  cards: [['In a menu, what does a small right arrow ▸ mean?', 'A cascading menu opens at the side'], ['Gray menu item', 'Not available right now, but kept in place so the menu stays familiar']]
});

lesson({
  id: 'pulldown', g: 'menu', step: 4, short: 'Pull-down and cascading', title: 'Pull-down menus, cascading menus and dialogue boxes',
  idea: 'The menu bar holds words. Each word pulls down a list. An arrow opens another list. Three dots open a dialogue box.',
  turn: 'This little spreadsheet works. Insert a chart, then open a file.',
  build(d, api) {
    const M = { File: [['New'], ['Open...', 'dlg'], ['Save', '', 'Ctrl+S'], ['Print...', 'dots', 'Ctrl+P']], Edit: [['Undo', '', 'Ctrl+Z'], ['Cut', '', 'Ctrl+X'], ['Copy', '', 'Ctrl+C'], ['Paste', '', 'Ctrl+V']], Insert: [['Cells...', 'dots'], ['Rows', 'row'], ['Columns'], ['Chart ▸', 'sub'], ['Page Break', 'off'], ['Function...', 'dots'], ['Picture...', 'dots']], Format: [['Font...', 'dots'], ['Bold', '', 'Ctrl+B']], Help: [['Contents']] };
    d.innerHTML = `<div class="mw"><div class="mt"><span>MiniSheet</span></div><div class="mbar" style="display:flex;border-bottom:2px solid var(--line);background:#fff;flex-wrap:wrap">${Object.keys(M).map(k => `<button data-m="${k}" style="border:0;background:none;padding:4px 12px">${k}</button>`).join('')}</div><div class="sheet1" style="position:relative;min-height:290px;background:#fff linear-gradient(var(--soft) 1px,transparent 1px) 0 0/100% 28px"><div class="ch" style="position:absolute;right:16px;top:20px"></div></div></div>`;
    const sh = $('.sheet1', d); const close = () => $$('.lst,.mw.dlg', sh).forEach(x => x.remove());
    $$('.mbar button', d).forEach(b => b.onclick = () => {
      const was = b.classList.contains('on1'); close(); $$('.mbar button', d).forEach(x => { x.classList.remove('on1'); x.style.background = ''; x.style.color = ''; }); if (was) return;
      b.classList.add('on1'); b.style.background = 'var(--c)'; b.style.color = '#fff';
      const p = el(`<div class="lst abs pop pd" style="top:0;left:${Math.min(b.offsetLeft, 170)}px;width:176px">${M[b.dataset.m].map(i => `<button data-a="${i[1] || ''}" class="m-${i[0].replace(/\W/g, '')}" ${i[1] === 'off' ? 'disabled' : ''}><span>${i[0]}</span><span>${i[2] || ''}</span></button>`).join('')}</div>`);
      sh.append(p); api.say(`<b>Pull-down menu</b> under ${b.dataset.m}. It is always available from the bar at the top.`);
      $$('button', p).forEach(x => x.onclick = () => {
        const a = x.dataset.a, n = x.firstChild.textContent; $$('.casc', sh).forEach(y => y.remove()); $$('button', p).forEach(y => y.classList.toggle('on', y === x));
        if (a === 'sub') { const c = el(`<div class="lst abs pop casc" style="top:${x.offsetTop}px;left:${p.offsetLeft + 172}px;width:140px"><button class="os">On This Sheet</button><button class="ns">As New Sheet</button></div>`); sh.append(c); api.say('<b>Cascading menu:</b> a second menu opens beside the first.'); $$('button', c).forEach(y => y.onclick = () => { close(); $('.ch', d).innerHTML = `<svg class="pop" width="150" height="110"><g fill="var(--c)"><rect x="10" y="50" width="26" height="55"/><rect x="46" y="20" width="26" height="85"/><rect x="82" y="65" width="26" height="40"/><rect x="118" y="35" width="26" height="70"/></g></svg>`; api.say('Chart inserted: <b>menu bar, pull-down, cascade</b>. Three short hops.'); }); }
        else if (a === 'dlg') { close(); const g = el(`<div class="mw dlg abs pop" style="left:10px;top:12px;right:10px;max-width:420px"><div class="mt"><span>Open</span><button class="x" aria-label="Close">x</button></div><div class="mb"><p>Look in: <b>My Documents</b></p><div class="row" style="align-items:stretch;margin:6px 0;flex-wrap:nowrap"><div class="lst fl" style="flex:1">${['notes.doc', 'cheetah.doc', 'schedule.doc'].map(f => `<button>${f}</button>`).join('')}</div><div style="display:grid;gap:6px"><button class="b ok">Open</button><button class="b ca">Cancel</button><button class="b adv">Advanced...</button></div></div><label>File name: <input class="in1 fn" style="width:150px"></label></div></div>`); sh.append(g); api.say('<b>Dialogue box:</b> the program needs more information, here which file.'); $$('.fl button', g).forEach(f => f.onclick = () => { $('.fn', g).value = f.textContent; $$('.fl button', g).forEach(y => y.classList.toggle('on', y === f)); }); const cl = () => g.remove(); $('.x', g).onclick = $('.ca', g).onclick = cl; $('.adv', g).onclick = () => api.say('Even a button can carry the three dots: <b>Advanced...</b> leads to another box.'); $('.ok', g).onclick = () => { const v = $('.fn', g).value; if (!v) return api.say('Choose a file first. The box is waiting for your answer.'); cl(); api.say(`<b>${v}</b> opened. The dialogue is over.`); }; }
        else if (a === 'dots') api.say(`<b>${n}</b> The <b>ellipsis (...)</b> is a promise: a dialogue box will appear and ask for details.`);
        else { close(); api.say(`<b>${n}</b> runs immediately. No dots, so no questions asked.${x.lastChild.textContent ? ' Experts use ' + x.lastChild.textContent + '.' : ''}`); }
      });
    });
  },
  show: [['.mbar', 'The <b>menu bar</b> contains <b>words</b>.', false], ['[data-m=Insert]', 'Click a word and a <b>pull-down menu</b> drops.'], ['.m-Function', 'See the <b>ellipsis</b>: Function... It means a dialogue box will open.', false], ['.m-Chart', 'See the arrow? It opens a <b>cascading menu</b>.'], ['.os', 'On This Sheet. Done.'], ['[data-m=File]', 'Now File.'], ['.m-Open', 'Open... has dots, so watch what appears.'], ['.fl button:nth-child(2)', 'A <b>dialogue box</b>. Choose a file.'], ['.dlg .ok', 'Confirm, and the dialogue closes.'], ['[data-m=Edit]', 'Last thing: keyboard shortcuts such as <b>Ctrl+C</b> sit on the right, for experts.']],
  notes: [['A12', '<b>Pull-down menus</b> are <b>always available</b> to the user by making selections on a <b>top menu bar</b>.<ul><li>Keyboard shortcuts, such as <b>Ctrl-C for copy</b>, are important to support <b>expert user efficiency</b></li></ul>(Toolbars and pop-ups, also on this slide, have their own lessons next.)'], ['A13', 'Labels on the spreadsheet picture:<ul><li><b>Menu bar</b>: contains words</li><li><b>Pull-down menu</b>: the list under a word</li><li><b>Cascading menu</b>: the list beside an item</li><li><b>Ellipsis (...)</b>: indicates a dialogue box</li></ul>'], ['A16', '<b>Dialogue box</b>: the “Open” box in a word processor, with Look in, a file list, a preview, File name, Open, Cancel and Advanced.']],
  hook: { line: 'Bar of words, down, side, dots', list: [['Bar', 'Words across the top'], ['Down', 'Pull-down menu'], ['Side', 'Cascading menu, like a waterfall spilling sideways'], ['Dots', 'Dialogue box. Think “to be continued...”']] },
  extra: '<p>In conversation, “I wanted to ask you...” with three dots means more is coming. A menu item ending in dots is the same: the program has a question for you.</p>',
  check: ['A menu item reads “Picture...”. What do the three dots tell you?', ['Choosing it opens a dialogue box', 'It opens a cascading menu', 'It is unavailable', 'It has a keyboard shortcut'], 'Ellipsis indicates a dialogue box. An arrow would mean a cascading menu.'],
  more: [['Why are shortcuts like Ctrl-C important?', ['They support expert user efficiency', 'They help beginners discover features', 'They make menus look shorter', 'They replace dialogue boxes'], 'Experts skip the menu entirely.'], ['Which menu is always available from the bar at the top?', ['Pull-down menu', 'Pop-up menu', 'Cascading menu', 'Audio menu'], 'Pop-ups appear only when you click somewhere.']],
  cards: [['Ellipsis (...) after a menu item', 'It opens a dialogue box'], ['Pull-down menus', 'Always available to the user by making selections on a top menu bar'], ['Menu bar or tool bar: which has words, which has images?', 'The menu bar contains words. The tool bar contains images.'], ['Cascading menu', 'A second menu that opens beside an item of the first one']]
});

lesson({
  id: 'toolbar', g: 'menu', step: 4, short: 'Toolbars and iconic menus', title: 'Toolbars and iconic menus: pictures you press',
  idea: 'The menu bar contains words. The toolbar contains images. Both offer actions on the object you can see.',
  turn: 'Use the toolbar to change the poster, then try the iconic menu.',
  build(d, api) {
    d.innerHTML = `<div class="g2"><div class="mw"><div class="mt"><span>Poster maker</span></div><div class="tool row" style="gap:5px;padding:6px;border-bottom:2px solid var(--line)">${[['B', 'Bold', 'font-weight:700'], ['I', 'Italic', 'font-style:italic'], ['U', 'Underline', 'text-decoration:underline'], ['A+', 'Bigger', ''], ['■', 'Color', 'color:var(--look)']].map(([t, n, s]) => `<button class="b" data-a="${n}" title="${n}" aria-label="${n}" aria-pressed="false" style="${s};min-width:42px">${t}</button>`).join('')}</div><div class="mb" style="display:grid;place-items:center;min-height:150px"><p class="po" style="font-size:26px;transition:font-size .2s">Open day</p></div></div>
      <div class="mw"><div class="mt"><span>Disc studio</span></div><div class="mb" style="display:grid;grid-template-columns:auto 1fr;gap:12px"><div class="ic" style="display:grid;gap:5px">${[['🎵', 'Audio', 'Create music discs from your audio collection.'], ['💾', 'Data', 'Back up your files.'], ['💿', 'Disc copier', 'Make an exact copy of a disc.'], ['🖼️', 'Case creator', 'Design a cover for the box.'], ['📷', 'Photo and video', 'Put your pictures and films on a disc.']].map(([e, n, t]) => `<button class="b" data-d="${t}" style="text-align:left;white-space:nowrap">${e} ${n}</button>`).join('')}</div><div class="mw ds" style="padding:10px;font-size:16px">Choose an icon to see what it does.</div></div></div></div>`;
    const p = $('.po', d), f = { Bold: ['fontWeight', '700'], Italic: ['fontStyle', 'italic'], Underline: ['textDecoration', 'underline'], Bigger: ['fontSize', '42px'], Color: ['color', 'var(--look)'] };
    $$('.tool button', d).forEach(b => b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true', [k, v] = f[b.dataset.a]; b.setAttribute('aria-pressed', on); p.style[k] = on ? v : (k === 'fontSize' ? '26px' : ''); api.say(`<b>${b.dataset.a}</b> ${on ? 'on' : 'off'}. The action happens to the <b>displayed object</b>, right in front of you.`); });
    $$('.ic button', d).forEach(b => b.onclick = () => { $$('.ic button', d).forEach(x => x.classList.toggle('on', x === b)); $('.ds', d).innerHTML = `<b>${b.textContent}</b><br>${b.dataset.d}`; api.say('<b>Iconic menu:</b> a menu whose items are pictures, here with labels and a description.'); });
  },
  show: [['.tool', 'A <b>toolbar</b> contains <b>images</b>, one click each.', false], ['[data-a=Bold]', 'Bold, and the poster changes at once.'], ['[data-a=Bigger]', 'Bigger. You see the result on the object itself.'], ['[data-a=Color]', 'Color.'], ['.ic button:nth-child(1)', 'This is an <b>iconic menu</b>: large pictures as the menu.'], ['.ic button:nth-child(5)', 'Picture plus label plus description, so nobody has to guess.']],
  notes: [['A12', '<b>Toolbars and iconic menus</b> offer <b>actions on a displayed object</b>.'], ['A14', '<b>Tool bars contain images.</b> The picture shows an inventory tracking form (warehouse location radio buttons, a product table) being built, with toolbars at the top and a floating palette of tool pictures.'], ['A17', '<b>Iconic menus</b>: a disc-burning program whose main menu is five big picture buttons (audio, data, CD copier, jewel case creator, photo and video) with a description panel.']],
  hook: { line: 'Menu bar talks. Tool bar draws.', list: [['Menu bar', 'contains words'], ['Tool bar', 'contains images'], ['Iconic menu', 'the whole menu is images']], tip: 'A toolbox holds things you pick up by looking, not by reading.' },
  extra: '<p>The emoji bar in a chat app is an iconic menu. The row of formatting buttons above an email is a toolbar.</p>',
  check: ['What do toolbars and iconic menus offer?', ['Actions on a displayed object', 'Answers to yes-no questions', 'A list of open windows', 'Help for the whole system'], 'You see the object, press a picture, and the object changes.'],
  more: [['On the slides, a tool bar contains ____ and a menu bar contains ____.', ['images, words', 'words, images', 'windows, dialogs', 'shortcuts, icons'], 'Menu bar talks, tool bar draws.']],
  cards: [['Toolbars and iconic menus offer…', 'Actions on a displayed object'], ['Iconic menu', 'A menu whose items are pictures']]
});

lesson({
  id: 'popup', g: 'menu', step: 4, short: 'Pop-up menus', title: 'Pop-up menus depend on where you click',
  idea: 'A pop-up menu appears when you click with a pointing device, and what is in it depends on where the cursor was.',
  turn: 'Click or right-click a class, the picture, and the empty space. Compare the menus.',
  build(d, api) {
    d.innerHTML = `<div class="sf" style="position:relative;background:#fff;border:2px solid var(--line);border-radius:8px;min-height:300px;padding:14px"><p class="muted">Schedule of classes</p><table style="border-collapse:collapse;margin:8px 0">${[['CPT 125', 'Lab', 'Th 2.30'], ['CPT 135', 'Primary', 'MF 1.30'], ['CPT 255', 'Lab', 'W 9.30']].map((r, i) => `<tr>${r.map((c, j) => `<td class="z cell c${i}${j}" data-z="cell" style="border:1px solid var(--ink2);padding:5px 14px;cursor:context-menu">${c}</td>`).join('')}</tr>`).join('')}</table><div class="z pic" data-z="pic" style="display:inline-block;border:2px solid var(--line);padding:8px 18px;font-size:34px;cursor:context-menu;background:var(--mist)">🏫</div></div>`;
    const M = { cell: ['Cut', 'Copy', 'Paste', 'Insert row', 'Format cells...'], pic: ['Crop picture', 'Replace picture...', 'Save as picture...'], empty: ['Paste', 'New table', 'Page color...'] }, N = { cell: 'a table cell', pic: 'a picture', empty: 'empty space' };
    const sf = $('.sf', d), open = e => {
      if (e.target.closest('.pm')) return; e.preventDefault(); $$('.pm', sf).forEach(x => x.remove());
      const z = e.target.closest('.z'), k = z ? z.dataset.z : 'empty', r = sf.getBoundingClientRect(); let x = e.clientX - r.left, y = e.clientY - r.top;
      if (!e.clientX) { const q = (z || sf).getBoundingClientRect(); x = z ? q.left - r.left + q.width / 2 : r.width * .75; y = z ? q.top - r.top + q.height / 2 : 60; }
      const p = el(`<div class="lst abs pm pop" style="width:176px;left:${Math.max(0, Math.min(x, r.width - 184))}px;top:${Math.min(y, r.height - M[k].length * 32 - 10)}px">${M[k].map(i => `<button>${i}</button>`).join('')}</div>`);
      $$('button', p).forEach(b => b.onclick = () => { p.remove(); api.say(`<b>${b.textContent}</b> done, without travelling to the top of the screen.`); }); sf.append(p);
      api.say(`You clicked on <b>${N[k]}</b>, so the menu offers: ${M[k].join(', ').toLowerCase()}`);
    };
    sf.addEventListener('contextmenu', open); sf.addEventListener('click', open);
  },
  show: [['.c11', 'Click a <b>class</b> in the table: cell actions.'], ['.pic', 'Click the <b>picture</b>: completely different choices.'], ['.sf', 'Click <b>empty space</b>: a third menu. The cursor position decided.']],
  notes: [['A12', '<b>Pop-up menus</b> appear on the display <b>in response to a click</b> with a pointing device. The contents usually <b>depend on where the cursor is</b> when the pointing device is clicked.'], ['A15', '<b>Pop-up menu</b> over a class-schedule spreadsheet: right on the selected cell, offering cut, copy, paste, insert, delete, format cells and hyperlink.']],
  hook: { line: 'Pop-up menus are like waiters', list: [['Click', 'They come when you call'], ['Where', 'They bring the menu for the table you are sitting at']], tip: 'Pull-down: always there at the top. Pop-up: appears where you are.' },
  extra: '<p>Press and hold a photo on your phone: share, delete, edit. Press and hold an app icon: remove, rearrange. Same gesture, different menu.</p>',
  check: ['What usually decides the contents of a pop-up menu?', ['Where the cursor is when you click', 'Which user is logged in', 'How long the program has been running', 'The size of the window'], 'It is context dependent: the place you click matters.'],
  more: [['Right-clicking a photo shows “Crop” and “Save picture”. This is a…', ['pop-up menu', 'pull-down menu', 'toolbar', 'two-dimensional menu'], 'It appeared in response to the click, at the cursor.']],
  cards: [['Pop-up menus', 'Appear in response to a click with a pointing device. Their contents usually depend on where the cursor is.']]
});

lesson({
  id: 'slider', g: 'menu', step: 4, short: 'Long lists: sliders', title: 'Menus for long lists: sliders',
  idea: 'When the choices are a range or numbers, do not list them all. Let the user slide.',
  turn: 'First try finding width 187 in the list. Then use the slider.',
  build(d, api) {
    d.innerHTML = `<div class="g2"><div><p><b>As a list</b> (291 items)</p><div class="lst ll" style="height:170px;max-width:170px;margin-top:6px">${Array.from({ length: 291 }, (_, i) => `<button data-v="${i + 10}">${i + 10}</button>`).join('')}</div></div>
      <div><p><b>As a slider</b></p><label style="display:block;margin-top:6px">Width <b class="wv">40</b><input class="w" type="range" min="10" max="300" value="40" style="width:100%;accent-color:var(--c)"></label><label style="display:block">Rotate <b class="rv">0</b>°<input class="r" type="range" min="0" max="360" value="0" style="width:100%;accent-color:var(--c)"></label></div></div>
      <div style="height:150px;display:grid;place-items:center;overflow:hidden;margin-top:8px"><div class="rect" style="height:34px;width:40px;background:var(--c);border:2px solid var(--line)"></div></div>`;
    const R = $('.rect', d), up = () => { R.style.width = $('.w', d).value + 'px'; R.style.transform = `rotate(${$('.r', d).value}deg)`; $('.wv', d).textContent = $('.w', d).value; $('.rv', d).textContent = $('.r', d).value; };
    $('.w', d).oninput = () => { up(); api.say(`Dragging the <b>thumb</b> along the <b>scale</b>: width ${$('.w', d).value}.`); }; $('.r', d).oninput = () => { up(); api.say(`Rotation ${$('.r', d).value}°. A range of values, so a slider feels natural.`); };
    $$('.ll button', d).forEach(b => b.onclick = () => { $('.w', d).value = b.dataset.v; up(); api.say(`Width ${b.dataset.v} from the list. How much scrolling did that take?`); });
  },
  show: [['.ll', '291 numbers as a menu. Nobody wants to <b>scroll</b> this.', async (l, api) => { for (let i = 0; i < 20; i++) { l.scrollTop += 60; await api.wait(45); } }], ['.w', 'A <b>slider</b> covers the whole range in one control.', async (i, api) => glide(i, 220, api)], ['.r', 'It works for any <b>range or numerical value</b>, such as rotation.', async (i, api) => glide(i, 160, api)], ['.rect', 'Users drag the <b>slider thumb</b> along the <b>scale</b> with a pointing device.', false]],
  notes: [['A18', '<b>Menus for long lists: sliders.</b> When items consist of <b>ranges</b> or <b>numerical values</b>, a slider is a natural choice to allow the selection of a value. Users select values by using a pointing device to <b>drag the slider thumb along the scale</b>. (Picture: an Edit menu whose Width item is a slider from 10 to 300, changing a rectangle.)']],
  hook: { line: 'Ranges ride the slide', list: [['Range', 'Volume, brightness, price'], ['Thumb', 'The part you drag'], ['Scale', 'The line of values it moves along']] },
  extra: '<p>Volume, brightness, video position, maximum price in a shop filter. All numbers on a range, all sliders. Your country is not a range, so it should never be a slider.</p>',
  check: ['For which choice is a slider the natural control?', ['Screen brightness from 0 to 100', 'Country of birth', 'Payment method', 'Email address'], 'Sliders suit ranges and numerical values.'],
  cards: [['When is a slider a natural choice?', 'When items consist of ranges or numerical values'], ['How does a user set a slider?', 'By dragging the slider thumb along the scale with a pointing device']]
});

lesson({
  id: 'twod', g: 'menu', step: 4, short: 'Long lists: 2D menus', title: 'Menus for long lists: two-dimensional menus',
  idea: 'Spread a long list into columns and everything is visible at once. One look, one click.',
  turn: 'Find “Holiday” in both versions and count your actions. Then explore the map menu.',
  build(d, api) {
    const G = ['Dairy', 'Frozen foods', 'Beverages', 'Bread and bakeshop', 'Breakfast foods', 'Snacks and candy', 'Grains and pasta', 'Soups and canned', 'Baking goods', 'Condiments', 'Oil and vinegar', 'Sauces and spices', 'Baby’s place', 'Natural and organic', 'Kosher foods', 'Pet store', 'Household', 'Office supplies', 'News and videos', 'Holiday'], E = '🥛 🧊 🧃 🥖 🥣 🍬 🍝 🥫 🧁 🍯 🫒 🧂 🍼 🥬 🍽️ 🐶 🧽 📎 📰 🎁'.split(' ');
    tabbed(d, api, [['Grocery shop', b => {
      let n = 0, last = 0;
      b.innerHTML = `<div class="side"><div><p><b>One column</b></p><div class="lst one" style="height:215px">${G.map(g => `<button>${g}</button>`).join('')}</div><p class="ct">Actions: 0</p></div><div><p><b>Two-dimensional</b></p><div class="two" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:5px">${G.map((g, i) => `<button class="b" data-g="${g}" style="padding:3px;font-size:14px;line-height:1.15"><span style="font-size:20px;display:block">${E[i]}</span>${g}</button>`).join('')}</div></div></div>`;
      $('.one', b).onscroll = () => { const t = Date.now(); if (t - last > 250) { n++; $('.ct', b).textContent = 'Actions: ' + n; } last = t; };
      $$('.one button', b).forEach(x => x.onclick = () => { n++; $('.ct', b).textContent = 'Actions: ' + n; api.say(`<b>${x.textContent}</b> took ${n} ${n === 1 ? 'action' : 'actions'} in the single column.`); n = 0; });
      $$('.two button', b).forEach(x => x.onclick = () => { $$('.two button', b).forEach(y => y.classList.toggle('on', y === x)); api.say(`<b>${x.dataset.g}</b> in <b>1 action</b>. No scrolling, because you can see every choice.`); });
    }], ['Map of Europe', b => {
      const C = { Norway: [5, 0], Denmark: [5, 1], Ireland: [1, 2], 'United Kingdom': [2, 2], Netherlands: [4, 2], Germany: [5, 2], Belgium: [3, 3], Luxembourg: [4, 3], 'Czech Republic': [6, 3], Slovakia: [7, 3], France: [3, 4], Switzerland: [4, 4], Austria: [6, 4], Hungary: [7, 4], Portugal: [1, 5], Spain: [2, 5], Italy: [5, 5], Slovenia: [6, 5], Croatia: [7, 5], Malta: [5, 6], Greece: [8, 6], Cyprus: [9, 6] };
      b.innerHTML = `<div class="side"><div class="lst cl" style="height:270px">${Object.keys(C).sort().map(c => `<button data-c="${c}">${c}</button>`).join('')}</div><div class="wrapx"><svg viewBox="30 0 505 275" style="width:100%;min-width:330px">${Object.entries(C).map(([c, [x, y]]) => `<g data-c="${c}" style="cursor:pointer"><rect x="${x * 51 - 10}" y="${y * 39}" width="48" height="36" rx="5" fill="#fff" stroke="#16213e" stroke-width="2"/><text x="${x * 51 + 14}" y="${y * 39 + 23}" text-anchor="middle" font-size="14" font-weight="700" fill="#16213e">${{ 'United Kingdom': 'UK', Netherlands: 'NL', 'Czech Republic': 'CZ', Switzerland: 'CH', Luxembourg: 'LU', Slovakia: 'SK', Slovenia: 'SI', Germany: 'DE', Croatia: 'HR', Austria: 'AT', Spain: 'ES', Portugal: 'PT', Ireland: 'IE', Norway: 'NO', Denmark: 'DK', Belgium: 'BE', France: 'FR', Hungary: 'HU', Italy: 'IT', Malta: 'MT', Greece: 'GR', Cyprus: 'CY' }[c]}</text></g>`).join('')}</svg></div></div>`;
      const pick = c => { $$('.cl button', b).forEach(x => { x.classList.toggle('on', x.dataset.c === c); if (x.dataset.c === c) x.parentNode.scrollTop = x.offsetTop - x.parentNode.offsetTop - 80; }); $$('g[data-c]', b).forEach(g => g.firstChild.setAttribute('fill', g.dataset.c === c ? '#ffd43b' : '#fff')); api.say(`<b>${c}</b>. Choose by name in the list or by place on the map. The map is a menu too.`); };
      $$('[data-c]', b).forEach(x => x.addEventListener('click', () => pick(x.dataset.c)));
    }]]);
  },
  show: [['.one', 'One long column. To reach Holiday you must <b>scroll</b>…', async (l, api) => { for (let i = 0; i < 16; i++) { l.scrollTop += 40; await api.wait(40); } }], ['.one button:last-child', '…and then click.'], ['.two [data-g=Holiday]', 'In the <b>two-dimensional menu</b> it was visible all along.'], ['[data-t="1"]', 'A map is a two-dimensional menu as well.'], ['g[data-c=Italy]', 'Know where it is? Click the <b>place</b>.'], ['.cl [data-c=Greece]', 'Know the name? Click the <b>word</b>.']],
  notes: [['A19', '<b>Two-dimensional menus</b><ul><li><b>Multiple-column</b> menus that give users a good <b>overview</b> of the choices, <b>reduce the number of required actions</b>, and allow <b>rapid selection</b></li><li>Especially useful in <b>web-page design</b>, to <b>minimize the scrolling</b> needed to see a long list and to give users a <b>single-screen overview</b> of the full set of choices</li></ul>'], ['A20', 'Example of a two-dimensional menu: an online grocery shop with 20 departments as a grid of icons and links.'], ['A21', 'Example: a travel site with a list of regions, a list of countries, and a clickable <b>map of Europe</b>.']],
  hook: { line: '2D menus <b>ORS</b>: <b>O</b>ne look, <b>R</b>educed actions, <b>S</b>peed', list: [['O', 'Overview on a single screen'], ['R', 'Reduced number of actions, less scrolling'], ['S', 'Speedy (rapid) selection']], tip: 'A supermarket shelf, not a till receipt.' },
  extra: '<p>The app grid on your phone is a two-dimensional menu. Imagine it as one tall column of 80 icons.</p>',
  check: ['Why are two-dimensional menus especially useful on web pages?', ['They minimize scrolling and show all choices on one screen', 'They hide rarely used choices', 'They need less internet bandwidth', 'They stop users from choosing twice'], 'Single-screen overview, less scrolling.'],
  more: [['Two-dimensional menus are best described as…', ['multiple-column menus', 'menus with 3D icons', 'menus that open sideways', 'menus with exactly two choices'], 'Several columns give width as well as height. Two choices only would be a binary menu.']],
  cards: [['Two-dimensional menus', 'Multiple-column menus: good overview, fewer actions, rapid selection'], ['Two ways to handle long lists in menus', 'Sliders (ranges and numbers) and two-dimensional menus (many items)']]
});

lesson({
  id: 'keys', g: 'menu', step: 4, short: 'Key-driven interface', title: 'Key-driven interfaces: menus without the mouse',
  idea: 'Every menu word has one underlined letter. Hold Alt, press that letter, and the menu opens.',
  turn: 'Press the on-screen Alt, then a letter. On a computer you can click the menu bar and use your real keyboard too.',
  build(d, api) {
    const W = [['File', 0], ['Edit', 0], ['View', 0], ['Insert', 0], ['Format', 1], ['Tools', 0], ['Table', 1], ['Window', 0], ['Help', 0]]; let alt = false;
    d.innerHTML = `<div class="kb" tabindex="0" style="border-radius:6px"><div class="mw" style="display:flex;flex-wrap:wrap;padding:4px">${W.map(([w, i]) => `<button class="wd" data-k="${w[i].toLowerCase()}" style="border:0;background:none;padding:4px 10px;font-size:20px;border-radius:4px">${w.slice(0, i)}<u style="text-underline-offset:3px">${w[i]}</u>${w.slice(i + 1)}</button>`).join('')}</div>
      <p style="text-align:center;margin:20px 0 14px" class="big ms">Alt + ?</p><div class="row" style="justify-content:center"><button class="b key" data-x="alt" aria-pressed="false" style="font:600 22px var(--px);padding:12px 22px">Alt</button>${'fevioawth'.split('').map(k => `<button class="b key" data-x="${k}" style="font:600 22px var(--px);width:50px;height:54px;padding:0">${k.toUpperCase()}</button>`).join('')}</div></div>`;
    const setAlt = v => { alt = v; $('[data-x=alt]', d).setAttribute('aria-pressed', v); };
    const hit = k => { const w = $(`.wd[data-k="${k}"]`, d); if (!alt) return api.say(`Just “${k}” would type a letter. <b>Hold Alt first</b> to talk to the menu.`); $$('.wd', d).forEach(x => { x.style.background = x === w ? 'var(--c)' : ''; x.style.color = x === w ? '#fff' : ''; }); $('.ms', d).textContent = `Alt + ${k.toUpperCase()} opens ${w.textContent}`; api.say(`<b>Alt and ${k}</b> selects the <b>${w.textContent}</b> option.${k === 'o' ? ' Not F, because File already took it.' : ''}`); setAlt(false); };
    $$('.key', d).forEach(b => b.onclick = () => b.dataset.x === 'alt' ? (setAlt(!alt), api.say('<b>Alt</b> is down. Now press an underlined letter.')) : hit(b.dataset.x));
    $$('.wd', d).forEach(b => b.onclick = () => { $$('.wd', d).forEach(x => { x.style.background = x === b ? 'var(--c)' : ''; x.style.color = x === b ? '#fff' : ''; }); api.say(`Clicking <b>${b.textContent}</b> with the mouse works too. Same menu, two routes.`); });
    $('.kb', d).onkeydown = e => { if (e.key === 'Alt') { setAlt(true); e.preventDefault(); } else if (e.altKey && e.code.startsWith('Key')) { const k = e.code[3].toLowerCase(); if ($(`.wd[data-k="${k}"]`, d)) { e.preventDefault(); setAlt(true); hit(k); } } };
  },
  show: [['.wd[data-k=f]', 'Mouse route: click the word <b>File</b>.'], ['[data-x=alt]', 'Keyboard route: press <b>Alt</b>…'], ['[data-x=f]', '…and <b>F</b>. File opens.'], ['[data-x=alt]', 'Alt again…'], ['[data-x=o]', '…and <b>O</b> opens F<u>o</u>rmat. F was taken by File.']],
  notes: [['A22', '<b>A key-driven interface</b> (a word processor’s menu bar). Besides selecting a command by clicking the word with a mouse, these options can also be selected with the <b>keyboard</b>.<ul><li>Pressing <b>Alt and f</b> at the same time selects the <b>File</b> option</li><li>Pressing <b>Alt and o</b> together selects the <b>Format</b> option</li></ul>']],
  hook: { line: '<b>Alt</b> is the <b>alt</b>ernative to the mouse', list: [['Alt + F', 'File'], ['Alt + O', 'Format, the second letter, because F is taken']], tip: 'The underlined letter is the key.' },
  extra: '<p><b>Alt</b> opens menus. <b>Ctrl</b> runs commands directly (Ctrl+C copies). Both matter to people who cannot use a mouse.</p>',
  check: ['In the slide’s example, which keys open the Format menu?', ['Alt and o', 'Alt and f', 'Ctrl and f', 'Ctrl and o'], 'Alt and f is File, so Format uses its underlined o.'],
  cards: [['Alt + F and Alt + O in the key-driven example', 'Alt + F selects File. Alt + O selects Format.'], ['Key-driven interface', 'Commands can be selected with the keyboard as well as by clicking']]
});

lesson({
  id: 'terms', g: 'menu', step: 4, short: 'Common GUI terms', title: 'Name the parts: common GUI terms',
  idea: 'Seven words you need for everything that follows. Learn them by pointing at them.',
  turn: 'Pick a name, then tap the matching part of the screen.',
  build(d, api) {
    const T = [['Tiled windows', 'tile', 'Side by side, no overlap.'], ['Cascading windows', 'casc', 'Stacked like a fan of cards.'], ['Text box', 'text', 'You type in it.'], ['Radio button', 'radio', 'One choice only.'], ['Check box', 'check', 'One or more choices.'], ['Button', 'btn', 'Press it and something happens.'], ['Icon', 'icon', 'A small picture with a meaning.']]; let sel = null, left = T.length;
    const P = 'class="pt" role="button" tabindex="0"';
    d.innerHTML = `<div class="chips tt" style="margin-bottom:14px">${T.map(t => `<button class="chip" data-k="${t[1]}">${t[0]}</button>`).join('')}</div>
     <div class="side" style="gap:34px"><div ${P} data-k="tile" style="max-width:130px;display:grid;grid-template-columns:1fr 1fr;align-self:start;border:1px solid var(--line);cursor:pointer">${'<i style="border:1px solid var(--line);height:44px;background:#fff;border-top-width:7px"></i>'.repeat(8)}</div>
     <div style="position:relative;max-width:470px;margin-left:16px"><div ${P} data-k="casc" style="position:absolute;inset:-16px 16px 16px -16px;border:2px solid var(--line);background:#fff;cursor:pointer;box-shadow:8px 8px 0 -2px #fff,8px 8px 0 0 var(--line)"></div>
     <div class="mw" style="position:relative;padding:12px"><b>New Customer</b><div class="g2" style="gap:10px;margin-top:8px"><fieldset style="padding:6px 10px"><legend>Name</legend>First <span ${P} data-k="text" style="display:inline-block;width:80px;height:24px;border:2px solid var(--line);vertical-align:middle;cursor:text"></span></fieldset>
     <fieldset style="padding:6px 10px"><legend>Screen</legend><span ${P} data-k="icon" style="font-size:24px;cursor:pointer">👈</span> back, forward 👉</fieldset>
     <fieldset style="padding:6px 10px"><legend>Account type</legend>${['checking', 'saving', 'mmf'].map((x, i) => `<div ${i ? '' : `${P} data-k="radio"`} style="cursor:pointer"><i style="display:inline-block;width:14px;height:14px;border:2px solid var(--line);border-radius:50%"></i> ${x}</div>`).join('')}</fieldset>
     <fieldset style="padding:6px 10px"><legend>Privileges</legend>${['newsletter', 'discounts'].map((x, i) => `<div ${i ? `${P} data-k="check"` : ''} style="cursor:pointer"><i style="display:inline-block;width:14px;height:14px;border:2px solid var(--line)"></i> ${x}</div>`).join('')}</fieldset></div>
     <div class="row" style="margin-top:10px;justify-content:center"><span class="pt b" role="button" tabindex="0" data-k="btn">Cancel</span><span class="b">Apply</span></div></div></div></div>`;
    $$('.tt .chip', d).forEach(c => c.onclick = () => { if (c.classList.contains('good')) return; $$('.tt .chip', d).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c; api.say(`Where is a <b>${c.textContent.toLowerCase()}</b>?`); });
    const hit = p => { const t = T.find(x => x[1] === p.dataset.k); if (!sel) return api.say(`That is a <b>${t[0].toLowerCase()}</b>. ${t[2]}`); if (sel.dataset.k === p.dataset.k) { sel.className = 'chip good pop'; p.style.boxShadow = '0 0 0 4px var(--ok)'; sel = null; left--; api.say(left ? `Yes, <b>${t[0].toLowerCase()}</b>. ${t[2]}` : '<b>All seven named.</b> You speak GUI now.'); if (!left) confetti(p); } else api.say(`That one is a <b>${t[0].toLowerCase()}</b>. Keep looking for the ${sel.textContent.toLowerCase()}.`); };
    $$('.pt', d).forEach(p => { p.addEventListener('click', e => { e.stopPropagation(); hit(p); }); p.addEventListener('keydown', e => { if (e.key === 'Enter') hit(p); }); });
  },
  show: [['tile', '<b>Tiled windows</b>: side by side, like bathroom tiles.'], ['casc', '<b>Cascading windows</b>: one behind the other, like a fan of cards.'], ['text', '<b>Text box</b>: type here.'], ['radio', '<b>Radio button</b>: round, one choice only.'], ['check', '<b>Check box</b>: square, as many as you like.'], ['btn', '<b>Button</b>: Cancel, Apply.'], ['icon', '<b>Icon</b>: a pointing hand for back and forward.']].map(([k, t]) => [`.pt[data-k=${k}]`, t, async (p, api) => { $(`.tt [data-k=${k}]`, api.demo).click(); p.click(); api.say(t); }]),
  notes: [['A23', '<b>Common GUI terms</b>, labelled on a “New Customer” form: <b>tiled windows, cascading windows, text box</b> (first and last name), <b>radio button</b> (account type: checking, saving, mmf), <b>check box</b> (privileges: newsletter, discounts), <b>button</b> (Cancel, Apply) and <b>icon</b> (back and forward hands).']],
  hook: { line: 'Circle is single, square can share', list: [['Round', 'Radio button, one only'], ['Square', 'Check box, several'], ['Tiles', 'On a wall: never overlap'], ['Cascade', 'A waterfall: each layer spills over the next']] },
  extra: '<p>Look at the sign-up form of any website and name every part out loud. Ten seconds, seven words.</p>',
  check: ['On the New Customer form, “checking, saving, mmf” are round buttons because…', ['a customer picks exactly one account type', 'round shapes are easier to draw', 'several account types can be picked', 'they open new windows'], 'Radio buttons: one choice from several.'],
  cards: [['Seven common GUI terms on the slide', 'Tiled windows, cascading windows, text box, radio button, check box, button, icon']]
});

lesson({
  id: 'hier', g: 'menu', step: 4, short: 'Hierarchical menus', title: 'Hierarchical menus: menus inside menus',
  idea: 'The most frequently used form of menus. Start general at the top, get more specific with every level.',
  turn: 'Travel from Menu 1 to Menu 10. Then try the office system and the nested list.',
  build(d, api) {
    const run = (b, N, E, w, start, names) => { const par = Object.fromEntries(E.map(([a, c]) => [c, a])); const trail = id => { const t = [id]; while (par[t[0]]) t.unshift(par[t[0]]); return t; }; const nm = i => String(N[i][2]).replace('|', ' '); const g = graph(b, { nodes: N, edges: E, W: 700, H: 270, w, h: 42, plain: 1, click(id, g) { if (id === start || par[id] === g.at || (par[g.at] && id === par[g.at])) { g.clear(); const t = trail(id); t.forEach((x, i) => { if (i) g.edge(t[i - 1], x).classList.add('hot'); }); g.cur(id); api.say(`Path: <b>${t.map(nm).join(', ')}</b>. Level ${t.length}.`); } else api.say('One level at a time. Move to a <b>child</b> of where you are, or go back to its parent.'); } }); g.cur(start); };
    tabbed(d, api, [['Menu 1 to 10', b => run(b, { 1: [320, 28, 'Menu 1'], 2: [190, 100, 'Menu 2'], 3: [320, 100, 'Menu 3'], 4: [450, 100, 'Menu 4'], 5: [580, 100, 'Menu 5'], 6: [70, 175, 'Menu 6'], 7: [190, 175, 'Menu 7'], 8: [310, 175, 'Menu 8'], 9: [470, 175, 'Menu 9'], 10: [190, 245, 'Menu 10'] }, [['1', '2'], ['1', '3'], ['1', '4'], ['1', '5'], ['2', '6'], ['2', '7'], ['2', '8'], ['4', '9'], ['7', '10']], 100, '1')],
    ['Office automation', b => run(b, { o: [350, 30, 'Office|Automation', 130, 48], w: [110, 118, 'Word|Processing', 124, 48], m: [270, 118, 'Electronic|Mail', 124, 48], s: [430, 118, 'Spreadsheet', 124, 48], g: [590, 118, 'Graphics', 124, 48], c: [60, 210, 'Create', 78], e: [148, 210, 'Edit', 78], p: [236, 210, 'Print', 78], f: [324, 210, 'File', 78] }, [['o', 'w'], ['o', 'm'], ['o', 's'], ['o', 'g'], ['w', 'c'], ['w', 'e'], ['w', 'p'], ['w', 'f']], 100, 'o')],
    ['Nested list', b => { const T = { 'Using Server Manager': ['Creating Computer Accounts', 'Synchronizing the Domain Database', ['Managing Remote Computer Resources', 'Managing Services', 'Managing Shares', 'Configuring Alerts']], 'Using the Event Viewer': ['Viewing Events', 'Filtering Events', 'Archiving Events'], 'Using the Repair Disk Utility': ['Installing the Utility', 'Using the Utility'], 'Summary': [] }; b.innerHTML = `<div class="mw nl" style="padding:12px;max-width:430px;min-height:240px">${Object.entries(T).map(([h, l]) => l.length ? `<details><summary style="cursor:pointer;color:var(--c)"><u>${h}</u></summary><div style="padding-left:26px">${l.map(x => Array.isArray(x) ? `<details><summary style="cursor:pointer;color:var(--c)"><u>${x[0]}</u></summary><div style="padding-left:26px">${x.slice(1).map(y => `<p><u>${y}</u></p>`).join('')}</div></details>` : `<p><u>${x}</u></p>`).join('')}</div></details>` : `<p><u>${h}</u></p>`).join('')}</div>`; $$('details', b).forEach(x => x.addEventListener('toggle', () => x.open && api.say('Indentation shows the level. The further right, the <b>more specific</b>.'))); }]]);
  },
  show: [['[data-t="0"]', 'A hierarchy: one menu on top, more below.'], ['.n[data-n="2"]', 'Menu 1 to <b>Menu 2</b>…'], ['.n[data-n="7"]', '…to <b>Menu 7</b>…'], ['.n[data-n="10"]', '…to <b>Menu 10</b>. Three choices, level 4.'], ['[data-t="1"]', 'A real one: an office automation system.'], ['.n[data-n=w]', 'Choose <b>Word Processing</b>…'], ['.n[data-n=p]', '…then <b>Print</b>. Only Word Processing’s children are reachable here.'], ['[data-t="2"]', 'The same idea as a nested list of links.'], ['.nl details summary', 'Open a heading to see its children.', async s => { s.parentNode.open = true; }]],
  notes: [['A24', '<b>Hierarchical (or sequential) menus</b>: Menu 1 leads to Menus 2, 3, 4 and 5. Menu 2 leads to 6, 7 and 8. Menu 4 leads to 9. Menu 7 leads to 10.'], ['A25', '<b>Hierarchical menus</b> are the <b>most frequently used form</b> of menus. Example: Office Automation splits into Word Processing (Create, Edit, Print, File), Electronic Mail, Spreadsheet and Graphics.'], ['A27', 'Example of a menu-driven interface: an indented list of links (Using Server Manager, Using the Event Viewer, Using the Repair Disk Utility, Working with a Workgroup Post Office, Using the Remoteboot Service, Summary), each with sub-links.']],
  hook: { line: 'A hierarchy is a family tree', list: [['Parent', 'The menu above, more general'], ['Child', 'The menu below, more specific'], ['Rule', 'One parent each, one level at a time']], tip: 'Highest frequency: <b>hier</b>archical is the <b>highe</b>r used one.' },
  extra: '<p>Phone settings: Settings, then Display, then Brightness. Three levels. Put Brightness seven levels deep and nobody would find it.</p>',
  check: ['Which form of menu is the most frequently used?', ['Hierarchical', 'Networked', 'Audio', 'Binary'], 'Slide 25 says it directly.'],
  more: [['In the slide’s hierarchy, which path leads to Menu 10?', ['Menu 1, 2, 7, 10', 'Menu 1, 4, 9, 10', 'Menu 1, 3, 7, 10', 'Menu 1, 2, 6, 10'], 'Menu 2 has children 6, 7 and 8, and Menu 7 has child 10.']],
  cards: [['Most frequently used form of menus', 'Hierarchical menus'], ['Office automation example: what is under Word Processing?', 'Create, Edit, Print, File']]
});

lesson({
  id: 'network', g: 'menu', step: 4, short: 'Networked menus', title: 'Networked menus: the bypass road',
  idea: 'In a network, the same node can be reached from different places. You skip the climb up and down the tree.',
  turn: 'You are working in Spreadsheet and want to print. Get to Print in each system.',
  build(d, api) {
    const base = { o: [350, 30, 'Office|Automation', 130, 48], w: [110, 120, 'Word|Processing', 124, 48], m: [270, 120, 'Electronic|Mail', 124, 48], s: [430, 120, 'Spreadsheet', 124, 48], g: [590, 120, 'Graphics', 124, 48] };
    const top = [['o', 'w'], ['o', 'm'], ['o', 's'], ['o', 'g']], net = []; 'wmsg'.split('').forEach(a => 'hpq'.split('').forEach(b => net.push([a, b])));
    const mk = (b, N, E) => {
      b.innerHTML = `<p style="margin-bottom:6px">You are in <b>Spreadsheet</b>. Goal: <b>Print</b>. Clicks: <b class="cl big">0</b></p>`; let n = 0;
      const g = graph(b, { nodes: N, edges: E, plain: 1, W: 700, H: 235, h: 40, click(id, g) { if (id === g.at) return; if (!E.some(e => (e[0] === g.at && e[1] === id) || (e[1] === g.at && e[0] === id))) return api.say('No road between those two. Follow the lines.'); const f = g.at; g.cur(id); g.hot(f, id); if (!g.edge(f, id)) g.hot(id, f); n++; $('.cl', b).textContent = n; api.say(id === 'p' ? `<b>Printed in ${n} ${n === 1 ? 'click' : 'clicks'}.</b> ${n === 1 ? 'That is the menu bypass.' : 'Up to the top and down again.'}` : `Now at <b>${N[id][2].replace('|', ' ')}</b>.`); } }); g.cur('s');
    };
    tabbed(d, api, [['Hierarchical', b => mk(b, { ...base, c: [55, 208, 'Create', 76], e: [140, 208, 'Edit', 76], p: [225, 208, 'Print', 76], f: [310, 208, 'File', 76] }, [...top, ['w', 'c'], ['w', 'e'], ['w', 'p'], ['w', 'f']])],
    ['Networked', b => { mk(b, { ...base, h: [190, 208, 'Help', 90], p: [350, 208, 'Print', 90], q: [510, 208, 'Quit', 90] }, [...top, ...net]); const k = el('<div class="row" style="margin-top:8px"><button class="b sc">Press Ctrl + P</button><span class="muted">the keyboard version of the bypass</span></div>'); $('.sc', k).onclick = () => api.say('<b>Printed with zero menu clicks.</b> Networked menus are often realized through keyboard shortcuts.'); b.append(k); }]]);
  },
  show: [['[data-t="0"]', 'First the <b>hierarchical</b> system. Print lives only under Word Processing.'], ['.n[data-n=o]', 'From Spreadsheet, climb up…'], ['.n[data-n=w]', '…down into Word Processing…'], ['.n[data-n=p]', '…to Print. <b>Three clicks.</b>'], ['[data-t="1"]', 'Now the <b>networked</b> system. Help, Print and Quit connect to every program.'], ['.n[data-n=p]', 'Spreadsheet straight to Print. <b>One click.</b>'], ['.sc', 'With a keyboard shortcut, not even that. This is the <b>menu bypass</b>.']],
  notes: [['A26', '<b>Networked menus</b> make nodes <b>accessible from different locations</b> in a menu.<ul><li>“<b>Menu bypass</b>”</li><li>Often realized through <b>keyboard shortcuts</b></li></ul>Example: under Office Automation, the programs Word Processing, Electronic Mail, Spreadsheet and Graphics all connect to <b>Help, Print and Quit</b>.']],
  hook: { line: 'Network = net = many knots, many roads', list: [['Tree', 'One road to each house'], ['Network', 'Many roads to the same house'], ['Bypass', 'Skip the city centre: Ctrl + P']] },
  extra: '<p>The search box in your phone settings is a bypass. So is a “Home” link on every page of a website.</p>',
  check: ['What is the “menu bypass” often realized through?', ['Keyboard shortcuts', 'Bigger menus', 'Pop-up windows', 'Radio buttons'], 'Ctrl + P jumps to Print from anywhere.'],
  more: [['Networked menus differ from hierarchical ones because…', ['a node can be reached from different locations', 'they have only one level', 'they cannot be used with a mouse', 'every node has exactly one parent'], 'Several routes lead to the same node.'], ['In the networked office example, which three nodes connect to all programs?', ['Help, Print, Quit', 'Create, Edit, Print', 'File, Edit, View', 'Open, Save, Close'], 'Every program needs those three.']],
  cards: [['Networked menus', 'Make nodes accessible from different locations in a menu (“menu bypass”), often through keyboard shortcuts'], ['Nodes shared by all programs in the networked example', 'Help, Print, Quit']]
});
