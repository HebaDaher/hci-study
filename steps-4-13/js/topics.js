/* Lesson text for every topic, in slide order: one-liner, slide points, examples, use case, exam tip, code, game */
const mini = (t, l, c = '') => `<div class="mini ${c}"><b>${t}</b>${Array.isArray(l) ? `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p>${l}</p>`}</div>`;
const g2 = (...x) => `<div class="grid2">${x.join('')}</div>`, g3 = (...x) => `<div class="grid3">${x.join('')}</div>`;
const ul = (...x) => `<ul>${x.map(i => `<li>${i}</li>`).join('')}</ul>`;
const table = (h, ...r) => `<div class="tscroll"><table class="cmp"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${r.map(x => `<tr>${x.map(y => `<td>${y}</td>`).join('')}</tr>`).join('')}</table></div>`;
/* games: sort = cards into boxes, order = put the list in order, rounds = quick situations (right answer first) */
const sortG = (title, intro, items, bins, hint) => ({ type: 'sort', title, intro, items, bins, hint });
const orderG = (title, intro, list) => ({ type: 'order', title, intro, list });
const roundsG = (title, intro, rounds) => ({ type: 'rounds', title, intro, rounds });
const BL = '#2563eb', GR = '#16a34a', PK = '#db2777', OR = '#d97706', PU = '#7c3aed', TE = '#0d9488';

const TOPICS = {
  /* ================= STEP 4 ================= */
  roadmap: {
    sec: 'm4', num: '★', grp: 'Overview', nav: 'Road map: Steps 4 → 13', title: 'The road map — Step 4 to Step 13',
    one: 'First decide how people <b>move</b>, then the <b>windows</b> and <b>controls</b>, then the <b>words</b>, and only at the end the <b>look</b>.',
    body: '<p>The deck opens with a cartoon: a man at a computer, and the computer is thinking <i>“Can’t you do anything right?”</i>. A bad interface makes the <b>user</b> feel stupid. These ten steps are how we avoid that.</p>',
    more: ['You design the menu of a café app (Step 4) long before you choose its brown colour (Step 12).', 'Building a house: rooms and doors first, paint last.'],
    use: '<b>University app.</b> Menus: Courses, Grades, Fees (4) → grades open in a window (5) → works with a finger (6) → buttons and lists (7) → “Your fee is due on Sunday” (8) → a progress bar while paying (9) → Arabic and English (10) → clear icons (11) → red = overdue (12) → one tidy screen (13).',
    exam: 'Do not mix <b>Step 5</b> (choose the <b>kind</b> of window) with <b>Step 13</b> (<b>organize and lay out</b> windows).',
    code: 'M · W · D · S · T · F · I · G · C · L',
    game: orderG('Put the ten steps in order', 'Click the steps from Step 4 to Step 13.', ['Menus and navigation', 'Kind of windows', 'Device-based controls', 'Screen-based controls', 'Clear text and messages', 'Feedback and guidance', 'Internationalization and accessibility', 'Graphics, icons, images', 'Proper colors', 'Organize and lay out windows'])
  },
  topics: {
    sec: 'm4', num: '★', nav: 'Step 4 overview (7 topics)', title: 'Step 4 overview — the 7 topics of menus',
    one: 'Step 4 = <b>develop system menus and navigation</b>: how to organise choices so users find them fast.',
    body: g2(mini('🧭 Organising', ['Task-related organization', 'Single menus', 'Combinations of multiple menus', 'Content organization']), mini('⚡ Using', ['Fast movement through menus', 'Data entry with menus', 'Audio menus and menus for small displays'])),
    more: ['<b>Single menu:</b> “Small, Medium or Large?”', '<b>Fast movement:</b> Ctrl+P instead of File → Print.', '<b>Audio menu:</b> “For English, press 2”.'],
    use: '<b>Bank.</b> The phone line says “press 1 for your balance” (<b>audio menu</b>). The watch app shows only three big choices (<b>small display</b>). The website lets regular users jump straight to “Transfer” (<b>fast movement</b>).',
    exam: 'Audio menus and small displays are <b>one</b> topic, so the list has <b>7</b> items, not 8.',
    code: 'T · S · C · C · F · D · A',
    game: roundsG('Which menu topic is it?', 'Read the situation and pick the Step 4 topic.', [
      ['“Press 1 for appointments, press 2 for the pharmacy.”', ['Audio menus', 'Data entry with menus', 'Single menus'], 'You hear the choices.'],
      ['A regular user presses Ctrl+P and never opens the File menu.', ['Fast movement through menus', 'Content organization', 'Audio menus'], 'Shortcuts help experts move fast.'],
      ['You choose your birth date from lists instead of typing it.', ['Data entry with menus', 'Combinations of multiple menus', 'Task-related organization'], 'A menu is used to enter data.'],
      ['Drinks opens Coffee, and Coffee opens Latte.', ['Combinations of multiple menus', 'Single menus', 'Menus for small displays'], 'One menu leads to another.']])
  },
  task: {
    sec: 'm4', num: '4.1', grp: 'Organising menus', nav: 'Task-related organization', title: 'Task-related menu organization',
    one: 'Arrange the menu around <b>what the user came to do</b>, not around how the program was built.',
    body: '<h3>The primary goal of a menu designer</h3><p>Create a <b>sensible, comprehensible, memorable and convenient</b> organization that is relevant to the user’s task.</p><h3>With meaningful organization…</h3>' + g3(mini('😎 Confidence', 'Users are confident in making their selections'), mini('📉 Errors', 'Error rates are reduced'), mini('⏱️ Think time', 'User think time is reduced')) + '<p><b>User think time</b> = the time from <b>menu presentation</b> to the <b>user’s selection</b> of an item.</p><p>The key to menu-structure design is <b>first to consider the task-related objects and actions</b>.</p>',
    more: ['<b>Music app:</b> objects = songs, playlists. Actions = play, add, share.', '<b>Supermarket:</b> milk is under “Dairy”, not under “M”.'],
    use: '<b>Hospital website.</b> Before: the menu showed departments A to Z, and patients got lost. After: “Book a visit”, “See my results”, “Pay a bill”. Patients choose with <b>confidence</b>, make <b>fewer errors</b> and need less <b>think time</b>.',
    exam: 'Think time <b>starts when the menu appears</b> and <b>ends when the user selects</b>. It is not the time the computer needs.',
    code: 'C · E · T',
    game: sortG('Good menu or bad menu?', 'Which menus are organised around the user’s task?', [['Book a flight, Check in, Manage booking', 'g'], ['Module 1, Module 2, Module 3', 'b'], ['Hot drinks, Cold drinks, Food', 'g'], ['Functions added in 2021, in 2022, in 2023', 'b'], ['Register, View grades, Pay fees', 'g'], ['Everything A to Z in one list of 90 items', 'b']], [['g', '✅ Task-related', GR], ['b', '❌ Not task-related', PK]], 'Ask: would a user say these words?')
  },
  struct: {
    sec: 'm4', num: '4.2', nav: 'Menu structures', title: 'Menu structures — single, linear, tree, acyclic, cyclic',
    one: 'Count the <b>parents</b> and look for <b>loops</b>: that tells you which structure it is.',
    body: table(['Structure', 'What it looks like', 'How to spot it'], ['<b>Single menu</b>', 'One box', 'One decision and finished'], ['<b>Linear sequence</b>', 'Boxes in a row', 'One after another, fixed order'], ['<b>Tree structure</b>', 'Branches', 'Every item has <b>one</b> parent'], ['<b>Acyclic network</b>', 'Branches that meet', '<b>Two or more</b> parents, but <b>no loop</b>'], ['<b>Cyclic network</b>', 'Arrows that go back up', 'You <b>can</b> travel in a circle']) + g2(mini('📖 Linear information structure', 'Home → Page 2 → Page 3 → Page 4 → Page 5 → Page 6. Like turning the pages of a book.'), mini('🕸️ Contextual information structure', 'Home, Page %, Page @, Page E, Page *, Page 6. Links follow <b>related content</b>, not numbers.')),
    more: ['<b>Linear:</b> airport check-in, one screen after another.', '<b>Tree:</b> folders on your laptop.', '<b>Acyclic:</b> “Sports socks” is under <b>Sport</b> and under <b>Socks</b>.', '<b>Cyclic / contextual:</b> Wikipedia links.'],
    use: '<b>Online shop.</b> Checkout is <b>linear</b>: address → payment → confirm. The product catalogue is a <b>tree</b>. “You may also like” links make it <b>contextual</b>.',
    exam: 'The “a” in <b>a</b>cyclic means <b>no</b>, like <b>a</b>typical = not typical. Acyclic = no cycle.',
    code: 'S · L · T · A · C',
    game: sortG('Name the structure', 'Put each example in the right structure.', [['Checkout: address, payment, confirm', 'l'], ['Survey with “Next” on every page', 'l'], ['Folders inside folders', 't'], ['Company chart where everyone has one boss', 't'], ['Sports socks under Sport and under Socks', 'a'], ['Wikipedia: A links to B, and B links back to A', 'c']], [['l', '➡️ Linear', BL], ['t', '🌳 Tree', GR], ['a', '🔀 Acyclic network', OR], ['c', '🔁 Cyclic network', PK]], 'One parent? Two parents? Can you loop back?')
  },
  single: {
    sec: 'm4', num: '4.3', grp: 'Single menus', nav: 'Binary, radio, check box', title: 'Single menus — binary, radio buttons, check boxes',
    one: '<b>Radio buttons</b> = pick exactly <b>one</b>. <b>Check boxes</b> = pick <b>one or more</b>.',
    body: '<p>A single menu may ask the user to choose between <b>two or more items</b>, or may allow <b>multiple selections</b>. Single menus often have more than two items.</p>' + g3(mini('🌓 Binary menu', 'The <b>simplest</b> case: true-false, male-female, yes-no'), mini('🔘 Radio buttons', '<b>Single-item</b> selection from a multiple-item menu'), mini('☑️ Check boxes', 'Selection of <b>one or more</b> items in a menu')),
    more: ['<b>Binary:</b> “Delete this file? Yes / No”.', '<b>Radio:</b> payment method, because you pay only once.', '<b>Check box:</b> pizza toppings.'],
    use: '<b>Course registration.</b> “Are you a new student?” is <b>binary</b>. “Choose your campus” uses <b>radio buttons</b>. “Choose your courses” uses <b>check boxes</b>.',
    exam: 'If the question says “only one”, answer <b>radio button</b>. If it says “all that apply”, answer <b>check box</b>.',
    code: 'ONE vs MANY',
    game: sortG('Radio, check box or binary?', 'Which control fits the question?', [['Which days can you work?', 'c'], ['Do you agree? Yes / No', 'b'], ['Choose your T-shirt size', 'r'], ['Which languages do you speak?', 'c'], ['Choose one delivery speed', 'r'], ['True or false?', 'b']], [['b', '🌓 Binary', PU], ['r', '🔘 Radio buttons', BL], ['c', '☑️ Check boxes', GR]], 'Two choices only? One of many? Or several?')
  },
  museum: {
    sec: 'm4', num: '4.4', nav: 'Real menu examples', title: 'Real examples — drop-down, Edit menu, download box, boot menu',
    one: 'Slides 8 to 11 are only pictures. Each one shows a list of choices, and the <b>small signs</b> tell you how it behaves.',
    body: table(['Slide', 'Picture', 'What to notice'], ['8', '“Select a Tutorial...” drop-down', 'Closed = 1 line. Open = 5 numbered choices'], ['9', 'Edit menu', '<b>Gray</b> items are not available now. Shortcuts are on the right'], ['10', 'Word processor menu and a download box', '▸ opens a second menu. The box has a progress bar, time left, a check box and buttons'], ['11', 'Advanced Boot Options', 'A menu-driven interface used <b>only with the keyboard</b>: arrows, Enter, Esc']),
    more: ['<b>▼</b> a list is folded here.', '<b>▸</b> another menu opens at the side.', '<b>...</b> a dialogue box will ask for more.', '<b>Gray</b> not available right now.'],
    use: '<b>Text editor.</b> You have not selected any text, so <b>Cut</b> and <b>Copy</b> are gray. They do not disappear, so you still remember where they are.',
    exam: 'A menu does <b>not</b> need a mouse. The boot menu is the example to give.',
    code: '▼ · ▸ · … · gray',
    game: roundsG('What does the sign mean?', 'Four tiny signs from real menus.', [
      ['The word “Copy” is gray.', ['Not available right now', 'Opens a dialogue box', 'It was already used'], 'Nothing is selected yet.'],
      ['The item ends with ▸', ['A second menu opens beside it', 'A sound will play', 'The item is finished'], 'That is a cascading menu.'],
      ['The item ends with “...”', ['A dialogue box will ask for more', 'The item is loading', 'The item is not available'], 'Ellipsis = dialogue box.'],
      ['The screen says ENTER=Choose, ESC=Cancel.', ['It is used with the keyboard', 'It needs a touch screen', 'It is an audio menu'], 'This is the boot options menu.']])
  },
  pulldown: {
    sec: 'm4', num: '4.5', nav: 'Pull-down and cascading', title: 'Pull-down menus, cascading menus and the dialogue box',
    one: 'Words on the <b>menu bar</b> → a <b>pull-down</b> menu → an arrow opens a <b>cascading</b> menu → three dots open a <b>dialogue box</b>.',
    body: g2(mini('⬇️ Pull-down menu', ['<b>Always available</b> from the <b>top menu bar</b>', 'Keyboard shortcuts (Ctrl-C for copy) support <b>expert user efficiency</b>']), mini('🏷️ The four labels (slide 13)', ['<b>Menu bar</b>: contains words', '<b>Pull-down menu</b>: the list under a word', '<b>Cascading menu</b>: the list at the side', '<b>Ellipsis (...)</b>: indicates a dialogue box'])) + '<p><b>Dialogue box (slide 16):</b> the “Open” window of a word processor: Look in, list of files, File name, Open, Cancel, Advanced.</p>',
    more: ['<b>Save</b> has no dots: it happens immediately.', '<b>Save As...</b> has dots: it asks for a name and a place.'],
    use: '<b>Spreadsheet.</b> You click <b>Insert</b> (menu bar) → a list drops (<b>pull-down</b>) → you point at <b>Chart ▸</b> → “On This Sheet / As New Sheet” opens at the side (<b>cascading</b>). “Picture...” opens a <b>dialogue box</b>.',
    exam: '<b>Arrow ▸ = cascading menu. Dots ... = dialogue box.</b> This pair is easy to swap.',
    code: 'BAR → DOWN → SIDE → DOTS',
    game: roundsG('Arrow or dots?', 'What happens when you click the item?', [
      ['Chart ▸', ['A cascading menu opens', 'A dialogue box opens', 'It runs immediately'], 'The arrow opens another menu.'],
      ['Print...', ['A dialogue box opens', 'A cascading menu opens', 'It runs immediately'], 'The dots ask for more information.'],
      ['Undo', ['It runs immediately', 'A dialogue box opens', 'A cascading menu opens'], 'No arrow and no dots.'],
      ['An expert wants to copy quickly.', ['Presses Ctrl-C', 'Opens a dialogue box', 'Uses a cascading menu'], 'Shortcuts support expert efficiency.']])
  },
  toolbar: {
    sec: 'm4', num: '4.6', nav: 'Toolbars and iconic menus', title: 'Toolbars and iconic menus',
    one: 'The <b>menu bar contains words</b>. The <b>tool bar contains images</b>. Both give actions.',
    body: '<p><b>Toolbars and iconic menus</b> offer <b>actions on a displayed object</b>: you see the object, you click a picture, the object changes.</p>' + g2(mini('🧰 Tool bar (slide 14)', 'A row of small pictures. The slide shows an inventory form (Warehouse Location) being built with toolbars and a floating tool palette.'), mini('🖼️ Iconic menu (slide 17)', 'The whole menu is pictures. The slide shows a CD program with five big buttons: audio, data, CD copier, jewel case creator, photo and video.')),
    more: ['<b>Toolbar:</b> B, I, U above an email.', '<b>Iconic menu:</b> the attach menu in a chat app: camera, photo, location.'],
    use: '<b>Photo editor.</b> Your photo is the <b>displayed object</b>. One click on ✂️ in the <b>toolbar</b> crops it, and you see the result at once.',
    exam: 'Key words for the definition: <b>“actions on a displayed object”</b>.',
    code: 'BAR = WORDS · TOOL = PICTURES',
    game: sortG('Menu bar, toolbar or iconic menu?', 'Sort what you see.', [['File, Edit, View, Help', 'm'], ['A row of small pictures: 💾 🖨️ ✂️', 't'], ['Insert, Format, Tools', 'm'], ['B, I, U above the text', 't'], ['Five big picture buttons as the main menu', 'i'], ['Start screen with only large icons', 'i']], [['m', '🔤 Menu bar', BL], ['t', '🧰 Toolbar', GR], ['i', '🖼️ Iconic menu', OR]], 'Words, small pictures in a row, or the whole menu in pictures?')
  },
  popup: {
    sec: 'm4', num: '4.7', nav: 'Pop-up menus', title: 'Pop-up menus',
    one: 'A pop-up menu comes <b>when you click</b>, and what is inside depends on <b>where you clicked</b>.',
    body: ul('Pop-up menus appear on the display <b>in response to a click</b> with a pointing device.', 'The contents usually <b>depend on where the cursor is</b> when the pointing device is clicked.') + '<p><b>Slide 15:</b> a class schedule in a spreadsheet. A pop-up menu sits right on the selected cell: cut, copy, paste, insert, delete, format cells.</p>',
    more: ['Right-click a <b>photo</b>: save, copy image.', 'Right-click a <b>link</b>: open in new tab, copy link.', 'Long-press a <b>message</b> on the phone: reply, forward, delete.'],
    use: '<b>File manager.</b> Right-click a file: Open, Rename, Delete. Right-click the empty desktop: New folder, Change background. <b>Same click, different place, different menu.</b>',
    exam: '<b>Pull-down</b> = always at the top. <b>Pop-up</b> = only after a click, at the cursor.',
    code: 'CLICK + WHERE',
    game: sortG('Pull-down or pop-up?', 'Sort the facts.', [['Always available at the top', 'd'], ['Opened from the menu bar', 'd'], ['Appears where the cursor is', 'u'], ['Contents depend on where you clicked', 'u'], ['Right-click on a picture', 'u'], ['Click the word File', 'd']], [['d', '⬇️ Pull-down', BL], ['u', '💬 Pop-up', OR]], 'Is it always there, or does it wait for a click?')
  },
  slider: {
    sec: 'm4', num: '4.8', grp: 'Menus for long lists', nav: 'Sliders', title: 'Menus for long lists — sliders',
    one: 'If the choices are a <b>range</b> or <b>numbers</b>, use a <b>slider</b> instead of a very long list.',
    body: ul('When items consist of <b>ranges</b> or <b>numerical values</b>, a slider is a <b>natural choice</b> to allow the selection of a value.', 'Users select values by using a <b>pointing device</b> to <b>drag the slider thumb along the scale</b>.') + '<p><b>Slide 18:</b> the Width item in a menu is a slider from 10 to 300, and it changes a rectangle.</p>',
    more: ['🔊 Volume', '☀️ Screen brightness', '💰 Maximum price in a shop filter', '⏩ Position in a video'],
    use: '<b>Hotel website.</b> “Price: 200 to 900 AED” is a <b>slider</b>, because price is a range. “City” is a list, because cities are not numbers on a scale.',
    exam: 'Two words to write: the <b>thumb</b> is dragged along the <b>scale</b>.',
    code: 'RANGE → SLIDE',
    game: sortG('Slider or list?', 'Is it a range of values or separate names?', [['Volume', 's'], ['Country', 'l'], ['Brightness', 's'], ['Maximum price', 's'], ['Favourite subject', 'l'], ['Payment method', 'l']], [['s', '🎚️ Slider', GR], ['l', '📋 List', BL]], 'Can you say “a bit more” or “a bit less”? Then it is a slider.')
  },
  twod: {
    sec: 'm4', num: '4.9', nav: 'Two-dimensional menus', title: 'Menus for long lists — two-dimensional menus',
    one: 'Put a long list in <b>several columns</b>, so users see <b>everything on one screen</b> and click once.',
    body: ul('<b>Multiple-column</b> menus give users a <b>good overview</b> of the choices, <b>reduce the number of required actions</b>, and allow <b>rapid selection</b>.', 'Especially useful in <b>web-page design</b>: they <b>minimize scrolling</b> and give a <b>single-screen overview</b> of the full set of choices.') + g2(mini('🛒 Slide 20', 'An online grocery shop: 20 departments in a grid (Dairy, Frozen Foods, Beverages…)'), mini('🗺️ Slide 21', 'A list of regions, a list of countries, and a clickable <b>map of Europe</b>')),
    more: ['The app grid on your phone.', 'The big menu of a clothes shop: Women, Men, Kids in columns.'],
    use: '<b>Online supermarket.</b> With one column, the user scrolls three times to reach “Holiday”. With a <b>two-dimensional menu</b>, all 20 departments are visible and it takes <b>one click</b>.',
    exam: 'Two-dimensional means <b>columns and rows</b>. It does not mean two choices (that is a <b>binary</b> menu).',
    code: 'O · R · S',
    game: roundsG('One column or 2D?', 'Pick the best answer.', [
      ['A web page has 24 categories and users keep scrolling.', ['Use a multiple-column menu', 'Use a binary menu', 'Hide half of the categories'], 'It minimizes scrolling.'],
      ['What does a 2D menu reduce?', ['The number of required actions', 'The number of users', 'The number of choices'], 'All the choices stay, with fewer actions.'],
      ['Clicking Italy on a map to choose a country is…', ['a two-dimensional menu', 'a linear sequence', 'an audio menu'], 'The map shows all choices on one screen.']])
  },
  keys: {
    sec: 'm4', num: '4.10', grp: 'Keyboard and GUI terms', nav: 'Key-driven interface', title: 'Key-driven interface',
    one: 'Hold <b>Alt</b> and press the <u>underlined</u> letter: the menu opens without a mouse.',
    body: '<p>Besides selecting a command by <b>clicking the word with a mouse</b>, the options can also be selected by the use of the <b>keyboard</b>.</p>' + table(['Keys', 'Selects', 'Why this letter?'], ['<b>Alt + f</b>', '<u>F</u>ile', 'First letter'], ['<b>Alt + o</b>', 'F<u>o</u>rmat', 'F is already used by File']),
    more: ['<b>Alt + E</b> opens <u>E</u>dit, <b>Alt + H</b> opens <u>H</u>elp.', '<b>Alt</b> opens a menu. <b>Ctrl</b> runs a command directly.'],
    use: '<b>Data-entry clerk.</b> She types all day. Taking her hand to the mouse 500 times is slow, so she uses <b>Alt + f</b> and shortcuts.',
    exam: 'The trap is <b>Format = Alt + o</b>, not Alt + f.',
    code: 'ALT + underlined letter',
    game: roundsG('Which keys?', 'Use the underlined letters from slide 22.', [
      ['Open the <u>F</u>ile menu', ['Alt + f', 'Alt + o', 'Ctrl + c'], 'F for File.'],
      ['Open the F<u>o</u>rmat menu', ['Alt + o', 'Alt + f', 'Alt + m'], 'F was taken by File.'],
      ['Copy the selected text', ['Ctrl + c', 'Alt + c', 'Alt + f'], 'Ctrl runs a command directly.']])
  },
  terms: {
    sec: 'm4', num: '4.11', nav: 'Common GUI terms', title: 'Common GUI terms',
    one: 'Seven words you must be able to <b>point at</b> on any screen.',
    body: table(['Term', 'On the “New Customer” form'], ['<b>Tiled windows</b>', 'Windows side by side, no overlap'], ['<b>Cascading windows</b>', 'Windows one behind the other'], ['<b>Text box</b>', 'First name, Last name'], ['<b>Radio button</b> ○', 'Account type: checking, saving, mmf'], ['<b>Check box</b> □', 'Privileges: newsletter, discounts'], ['<b>Button</b>', 'Cancel, Apply'], ['<b>Icon</b>', 'The hands: back and forward']),
    more: ['Open any sign-up form and say the name of every part out loud.'],
    use: '<b>Bank form.</b> A customer can have only one account type, so it is a <b>radio button</b>. She can take the newsletter <b>and</b> the discounts, so they are <b>check boxes</b>.',
    exam: 'You may get a picture and have to label it. Remember: <b>circle = radio, square = check box</b>.',
    code: '○ ONE · □ MANY',
    game: roundsG('What is it called?', 'Name the part from its description.', [
      ['A small round control. Only one can be on.', ['Radio button', 'Check box', 'Icon'], 'Circle = one.'],
      ['A small picture with a meaning.', ['Icon', 'Text box', 'Button'], 'Like the back and forward hands.'],
      ['You type your first name in it.', ['Text box', 'Check box', 'Radio button'], 'First and Last are text boxes.'],
      ['Windows side by side like bathroom tiles.', ['Tiled windows', 'Cascading windows', 'Dialogue boxes'], 'No overlap.']])
  },
  hier: {
    sec: 'm4', num: '4.12', grp: 'Hierarchical vs networked', nav: 'Hierarchical menus', title: 'Hierarchical (sequential) menus',
    one: 'Menus inside menus, from <b>general</b> to <b>specific</b>. It is the <b>most frequently used</b> form of menus.',
    body: g2(mini('🌳 Slide 24', ['Menu 1 → Menus 2, 3, 4, 5', 'Menu 2 → Menus 6, 7, 8', 'Menu 4 → Menu 9', 'Menu 7 → Menu 10']), mini('🏢 Slide 25: Office Automation', ['Word Processing → Create, Edit, Print, File', 'Electronic Mail', 'Spreadsheet', 'Graphics'])) + '<p><b>Slide 27:</b> an example of a menu-driven interface: an indented list of links (Using Server Manager, Using the Event Viewer, Using the Repair Disk Utility, Working with a Workgroup Post Office, Using the Remoteboot Service, Summary).</p>',
    more: ['Phone: Settings → Display → Brightness.', 'University site: Faculties → Engineering → Computer Science.'],
    use: '<b>Company system.</b> To create a letter, the user chooses <b>Office Automation → Word Processing → Create</b>. Each choice is more specific than the last one.',
    exam: 'Question: “most frequently used form of menus?” Answer: <b>hierarchical</b>.',
    code: 'PARENT → CHILD',
    game: orderG('Go from general to specific', 'Click the path from the top menu to the last one.', ['Phone', 'Settings', 'Display', 'Brightness'])
  },
  network: {
    sec: 'm4', num: '4.13', nav: 'Networked menus', title: 'Networked menus — the “menu bypass”',
    one: 'The same item can be reached <b>from different places</b>, so you skip the long way.',
    body: ul('Networked menus make nodes <b>accessible from different locations</b> in a menu.', 'This is called <b>“menu bypass”</b>.', 'It is often realized through <b>keyboard shortcuts</b>.') + table(['', '🌳 Hierarchical', '🕸️ Networked'], ['Ways to reach an item', 'One', 'Many'], ['Office example', 'Print is only under Word Processing', '<b>Help, Print, Quit</b> are connected to <b>all</b> programs'], ['From Spreadsheet to Print', '3 clicks', '1 click, or Ctrl+P']),
    more: ['The 🔍 search in your phone settings.', 'A “Home” link on every page of a website.'],
    use: '<b>Office program.</b> Sara is in the Spreadsheet and wants to print. In the hierarchical menu she goes up, then down into Word Processing, then Print. In the <b>networked</b> one she presses <b>Ctrl+P</b>.',
    exam: 'Remember the three shared nodes: <b>Help, Print, Quit</b>.',
    code: 'H · P · Q',
    game: sortG('Hierarchical or networked?', 'Sort the facts.', [['Most frequently used form', 'h'], ['Each item has one path', 'h'], ['Office Automation → Word Processing → Edit', 'h'], ['Menu bypass', 'n'], ['Reachable from different locations', 'n'], ['Often uses keyboard shortcuts', 'n']], [['h', '🌳 Hierarchical', GR], ['n', '🕸️ Networked', PU]], 'One road or many roads?')
  },

  /* ================= STEPS 5 TO 7 ================= */
  styles: {
    sec: 's57', num: '5.1', grp: 'Step 5 · Windows', nav: 'Window presentation styles', title: 'Window presentation styles — tiled, overlapping, cascading',
    one: '<b>Tiled</b> = side by side. <b>Overlapping</b> = papers on a desk. <b>Cascading</b> = overlapping, but <b>automatically</b> in neat steps.',
    body: '<p>Step 5 is <b>select the appropriate kind of windows</b>. First question: how do several windows share one screen?</p>' + g3(mini('🧱 Tiled windows', 'The screen is divided. Nothing is hidden.'), mini('📄 Overlapping windows', 'Windows can cover each other. Click one to bring it to the front.'), mini('🃏 Cascading windows', 'A <b>special type of overlapping</b> window: <b>automatically arranged</b> in a <b>regular progression</b>.')),
    more: ['<b>Tiled:</b> split screen on a tablet.', '<b>Overlapping:</b> your normal desktop.', '<b>Cascading:</b> a fan of playing cards, every title bar visible.'],
    use: '<b>Student writing a report.</b> She puts the PDF and the document <b>tiled</b>, so she reads and writes at the same time. Her other windows stay <b>overlapping</b> behind.',
    exam: 'For cascading, write all three: <b>special type of overlapping + automatically arranged + regular progression</b>.',
    code: 'T · O · C',
    game: sortG('Which window style?', 'Match the description to the style.', [['Split screen on a tablet', 't'], ['Nothing is hidden', 't'], ['Papers thrown on a desk', 'o'], ['Drag one window over another', 'o'], ['Automatically arranged in steps', 'c'], ['Every title bar peeks out', 'c']], [['t', '🧱 Tiled', BL], ['o', '📄 Overlapping', OR], ['c', '🃏 Cascading', PU]], 'No overlap, free overlap, or neat overlap?')
  },
  wtypes: {
    sec: 's57', num: '5.2', nav: 'Types of windows', title: 'Types of windows — primary, secondary, dialog box, pop-up',
    one: 'The <b>primary</b> window is the boss. The others <b>help</b> it, <b>ask</b> for it or <b>tell</b> you something extra.',
    body: table(['Window', 'What the slide says', 'Example on the slide'], ['👑 <b>Primary</b>', 'The main window', 'My Computer'], ['🧑‍💼 <b>Secondary</b>', '<b>Supplemental</b>, may be <b>dependent upon a primary window</b>', 'Tabs settings'], ['❓ <b>Dialog box</b>', '<b>Always displayed from another window</b>', 'Save As'], ['📢 <b>Pop-up window</b>', 'Can be used to display <b>additional information</b>', 'Stop virtual machine? Data loss is possible']),
    more: ['Photo editor: canvas = primary, brush settings = secondary, “Save as” = dialog, “Low disk space” = pop-up.'],
    use: '<b>Word processor.</b> You close the document (<b>primary</b>) and its Tabs window (<b>secondary</b>) closes too, because it <b>depends</b> on it.',
    exam: 'The word <b>“always”</b> belongs to dialog boxes: always displayed <b>from another window</b>.',
    code: 'BOSS · HELPER · ASKER · TELLER',
    game: roundsG('Which window opened?', 'Pick the window type.', [
      ['You choose Save As and a box asks for the file name.', ['Dialog box', 'Primary window', 'Cascading window'], 'It is displayed from another window and asks something.'],
      ['The main window of the program, where the work is done.', ['Primary window', 'Secondary window', 'Pop-up window'], 'The boss.'],
      ['A small settings window that closes when the document closes.', ['Secondary window', 'Primary window', 'Tiled window'], 'It depends on a primary window.'],
      ['“Are you sure? Data loss is possible.”', ['Pop-up window', 'Primary window', 'Overlapping window'], 'It displays additional information.']])
  },
  device: {
    sec: 's57', num: '6', grp: 'Step 6 · Device controls', nav: 'Device-based controls', title: 'Device-based controls — 7 things your hand must do',
    one: 'A mouse, finger or pen is good if it can do these <b>seven jobs</b> well.',
    body: '<p>Step 6 is <b>select the proper device-based controls</b>. Characteristics of device-based controls:</p>' + g2(mini('👉 First four', ['To <b>point</b> at an object on the screen', 'To <b>select</b> it, or identify it as the <b>focus of attention</b>', 'To <b>drag</b> an object across the screen', 'To <b>draw</b> something free form']), mini('🎯 Last three', ['To <b>track</b> or follow a <b>moving</b> object', 'To <b>orient or position</b> an object', 'To <b>enter or manipulate</b> data or information'])),
    more: ['<b>Draw:</b> sign your name. Easy with a pen, hard with a mouse.', '<b>Track:</b> keep the target on a flying drone.', '<b>Orient:</b> turn a photo.'],
    use: '<b>Map app.</b> You <b>point</b> at a place, <b>select</b> it, <b>drag</b> the map, <b>orient</b> it to the north, and the blue dot <b>tracks</b> you while you walk.',
    exam: '<b>Step 6 = in your hand</b> (device). <b>Step 7 = on the glass</b> (screen).',
    code: 'P · S · D · D · T · O · E',
    game: sortG('What is the hand doing?', 'Match each action to its job.', [['Following a moving ball with the cursor', 't'], ['Rotating a chair in a 3D room', 'o'], ['Signing with a finger', 'dr'], ['Moving a file into a folder', 'dg'], ['Typing your phone number', 'e'], ['Clicking one photo to make it active', 's']], [['s', '✅ Select', BL], ['dg', '✊ Drag', GR], ['dr', '✏️ Draw', PK], ['t', '🎯 Track', OR], ['o', '🧭 Orient', PU], ['e', '⌨️ Enter', TE]], 'Drag moves an object. Draw makes a new line.')
  },
  families: {
    sec: 's57', num: '7.0', grp: 'Step 7 · Screen controls', nav: 'The 6 control families', title: 'Screen-based controls — the 6 families',
    one: 'Every control on a screen is for <b>pressing</b>, <b>typing</b>, <b>picking</b>, <b>typing or picking</b>, <b>looking</b>, or something <b>else</b>.',
    body: '<p>Step 7 is <b>choose the proper screen-based controls</b>.</p>' + g3(mini('1. Button', 'Press'), mini('2. Text entry / read-only', 'Type or read'), mini('3. Selection', 'Pick'), mini('4. Combination entry / selection', 'Type <b>or</b> pick'), mini('5. Presentation', 'Look'), mini('6. Other', 'Slider, tabs, date-picker, tree view, scroll bars')),
    more: ['The slides give no example for <b>presentation controls</b>. Extra examples: a progress bar, a label, a tooltip. They only show information.'],
    use: '<b>Flight search.</b> City = <b>combination</b> (type or pick), class = <b>selection</b>, name = <b>text entry</b>, date = <b>date-picker</b> (other), loading bar = <b>presentation</b>, Search = <b>button</b>.',
    exam: 'If you can <b>type and pick</b> in the same control, the family is <b>combination</b>.',
    code: 'B · T · S · C · P · O',
    game: orderG('Say the 6 families in slide order', 'Click them in the order of slide 36.', ['Button', 'Text entry / read-only controls', 'Selection controls', 'Combination entry / selection controls', 'Presentation controls', 'Other controls'])
  },
  button: {
    sec: 's57', num: '7.1', nav: 'Buttons', title: 'Buttons — when to use them',
    one: 'Use a button for <b>frequently used actions</b> that are <b>specific to a window</b>.',
    body: '<h3>Proper usage: four jobs</h3>' + g2(mini('⚡ Happen', 'To cause something to happen <b>immediately</b>'), mini('🪟 Window', 'To display <b>another window</b>'), mini('📋 Options', 'To display a <b>menu of options</b>'), mini('🌙 Mode', 'To set a <b>mode</b> or property value')) + '<p><b>Pictures on slide 37:</b> command buttons (OK, Cancel, Help), toolbar buttons without labels, and a symbol button.</p>',
    more: ['<b>Send</b>: immediately.', '<b>Help</b>: another window.', '<b>Share ▾</b>: a menu of options.', '<b>Mute</b>: a mode that stays on.'],
    use: '<b>Video call.</b> 🎤 Mute sets a <b>mode</b>. “Leave” happens <b>immediately</b>. “...” shows a <b>menu of options</b>. “Settings” opens <b>another window</b>.',
    exam: 'If the state <b>stays</b> until you press again, the answer is <b>set a mode</b>.',
    code: 'W · O · M · P',
    game: sortG('What does the button do?', 'Sort the buttons into the four jobs.', [['Send', 'h'], ['Ring the bell', 'h'], ['Settings window', 'w'], ['Share ▾', 'o'], ['Dark mode on / off', 'm'], ['Mute', 'm']], [['h', '⚡ Immediately', GR], ['w', '🪟 Another window', BL], ['o', '📋 Menu of options', OR], ['m', '🌙 Set a mode', PU]], 'Does something stay on afterwards? Then it is a mode.')
  },
  text: {
    sec: 's57', num: '7.2', nav: 'Text entry controls', title: 'Text entry / read-only controls',
    one: 'If you <b>cannot list the answers</b>, let the user type.',
    body: g2(mini('✍️ Two types exist', ['<b>Single line</b>', '<b>Multiple line</b>']), mini('👍 Most useful for data that is…', ['<b>Unlimited in scope</b>', '<b>Difficult to categorize</b>', 'Of a variety of <b>different lengths</b>'])) + '<p><b>Pictures on slide 38:</b> Account (Savings), and Date and Telephone shown two ways: as separate small boxes, and as one box with the signs / and ( ) already inside.</p>',
    more: ['<b>Single line:</b> name, email.', '<b>Multiple line:</b> comments, a complaint.', '<b>Read-only:</b> your student ID on the form.'],
    use: '<b>Feedback form.</b> “Tell us about your visit” can be three words or three paragraphs, so it is a <b>multiple-line</b> text box. “Blood group” has only eight answers, so it should <b>not</b> be typed.',
    exam: 'The three conditions again: <b>unlimited, difficult to categorize, different lengths</b>.',
    code: 'U · D · L',
    game: sortG('Type it or pick it?', 'Which data needs a text box?', [['Your comments', 't'], ['Full name', 't'], ['Day of the week', 'p'], ['Reason for your complaint', 't'], ['Blood group', 'p'], ['Yes or no', 'p']], [['t', '✍️ Text box', GR], ['p', '👆 Let them pick', BL]], 'Could you write all possible answers in a short list?')
  },
  select: {
    sec: 's57', num: '7.3', nav: 'Selection controls', title: 'Selection controls — 6 ways to pick',
    one: 'The user only <b>picks</b>. The six controls differ in <b>how many</b> you can pick and <b>how much space</b> they need.',
    body: table(['Control', 'Remember', 'Example on the slide'], ['🔘 <b>Radio buttons</b>', 'One, all visible', 'Monthly, Quarterly, Semi-annually, Annually'], ['☑️ <b>Check boxes</b>', 'One or more', 'Bold, Italic, Subscript, Underline'], ['🎨 <b>Palettes</b>', 'A series of <b>graphical alternatives</b>', 'Gray tones'], ['📜 <b>List boxes</b>', 'List always open', 'Events and files'], ['🔽 <b>Drop-down</b>', 'Opens when needed', 'Country, language, keyboard layout'], ['↕️ <b>Pop-up list box</b>', 'Closed and open', 'Horizontal: Left, Right, Centered']),
    more: ['Few options and much space → <b>radio buttons</b>.', 'Many options and little space → <b>drop-down</b>.', 'You must <b>see</b> it to choose → <b>palette</b>.'],
    use: '<b>T-shirt shop.</b> Size = radio buttons, colour = <b>palette</b>, country = <b>drop-down</b> (there are 200), extras = check boxes.',
    exam: 'Definition to learn word by word: a palette is “a control consisting of a <b>series of graphical alternatives</b>”.',
    code: 'R · C · P · L · D · P',
    game: sortG('Pick the best selection control', 'Which one fits?', [['Choose a wall colour by looking', 'p'], ['One of three sizes', 'r'], ['Your country from 200', 'd'], ['All the hobbies you like', 'c'], ['Choose a border pattern', 'p'], ['Your birth year, with very little space', 'd']], [['r', '🔘 Radio', BL], ['c', '☑️ Check box', GR], ['p', '🎨 Palette', PK], ['d', '🔽 Drop-down', OR]], 'How many answers? How much space? Is it visual?')
  },
  combo: {
    sec: 's57', num: '7.4', nav: 'Combination controls', title: 'Combination controls — spin box, combo box, drop-down combo box',
    one: 'In all three you can <b>type or pick</b>. The difference is <b>how you see the list</b>.',
    body: table(['Control', 'Purpose (slide)', 'The list is…'], ['🔢 <b>Spin box</b>', 'Make a selection by <b>scrolling</b> through a <b>small set of meaningful predefined choices</b>, or <b>typing</b> text', 'one value at a time ▲▼'], ['📋 <b>Combo box</b>', 'Typed entry in a text box, or selection from a <b>permanently displayed</b> list box attached to it', '<b>always open</b>'], ['🔽 <b>Drop-down / pop-up combo box</b>', 'Typed entry, or selection from a list that <b>may be closed and retrieved as needed</b>', '<b>opened when needed</b>']) + '<p><b>Examples on the slides:</b> left and right margin (spin box), font style and size (combo box), baud rate 9600 (drop-down combo box).</p>',
    more: ['Font size in a word processor: pick 12 or type 13 = <b>drop-down combo box</b>.', 'Number of guests ▲▼ = <b>spin box</b>.'],
    use: '<b>Ticket machine.</b> “How many tickets?” is a <b>spin box</b>: the set is small (1 to 8), and you can also type 4.',
    exam: '<b>Permanently displayed</b> = combo box. <b>Closed and retrieved as needed</b> = drop-down combo box.',
    code: 'SPIN · SEE · DROP',
    game: roundsG('Which combination control?', 'Look at the list.', [
      ['The list is always visible under the text box.', ['Combo box', 'Spin box', 'Drop-down combo box'], 'Permanently displayed.'],
      ['Two small arrows change the number 1, 2, 3…', ['Spin box', 'Combo box', 'Palette'], 'You scroll through a small set.'],
      ['The list is closed until you press ▼, and you can also type.', ['Drop-down combo box', 'Combo box', 'Radio button'], 'Closed and retrieved as needed.'],
      ['What can you do in all three?', ['Type or pick', 'Only pick', 'Only type'], 'That is why they are “combination”.']])
  },
  slparts: {
    sec: 's57', num: '7.5', nav: 'Other controls and the slider', title: 'Other operable controls — and the parts of a slider',
    one: 'Five other controls: <b>slider, tabs, date-picker, tree view, scroll bars</b>. The slider has <b>six parts</b> to label.',
    body: '<p>Slides 43 and 44 show the same list: <b>Slider, Tabs, Date-Picker, Tree View, Scroll Bars</b>. Slide 45 opens up the slider:</p>' + g3(mini('Shaft', 'The track'), mini('Arm', 'The part you move'), mini('Detent', 'A mark at a special value'), mini('Buttons', 'Small exact steps ◂ ▸'), mini('Scale', 'The numbers 0 to 120'), mini('Text box', 'The exact value: 71')),
    more: ['The small “click” you feel in the middle of a balance knob is a <b>detent</b>.'],
    use: '<b>Air conditioner app.</b> You drag the <b>arm</b> along the <b>shaft</b>, read the <b>scale</b>, fix it with the <b>buttons</b>, and the <b>text box</b> shows 22.',
    exam: 'You may have to label the picture. <b>Arm</b> moves, <b>detent</b> only marks.',
    code: 'S · T · D · T · S',
    game: roundsG('Which part of the slider?', 'Slide 45 without the picture.', [
      ['The long track', ['Shaft', 'Scale', 'Arm'], 'The arm moves along it.'],
      ['The part you drag', ['Arm', 'Detent', 'Buttons'], 'It shows the current value.'],
      ['A mark at a special value', ['Detent', 'Shaft', 'Text box'], 'The arm can stop there.'],
      ['The numbers 0, 10, 20… under the track', ['Scale', 'Shaft', 'Buttons'], 'It tells you the value.'],
      ['The place that shows exactly 71', ['Text box', 'Scale', 'Detent'], 'You can also type there.']])
  },
  others: {
    sec: 's57', num: '7.6', nav: 'Tabs, dates, trees, scroll', title: 'Tabs, date-picker, tree view, scroll bar',
    one: 'Four controls that put <b>a lot of content in a small space</b>.',
    body: g2(mini('📑 Tabs (slide 46)', 'Accessibility Properties: Keyboard, Sound, Display, Mouse, General. Five pages in one window.'), mini('📅 Date-picker (slide 47)', 'A field that opens a calendar: January 1999, arrows for other months.'), mini('🌲 Tree view (slide 48)', 'Folders inside folders that open and close: Desktop, My Documents, My Computer, Local Disk.'), mini('📏 Scroll bar (slide 48)', 'Arrows at both ends and a box that moves between them.')),
    more: ['<b>Tabs</b> are dividers in a ring binder.', '<b>Scroll bar</b> is an elevator: the box shows your floor.'],
    use: '<b>Hotel booking.</b> A <b>date-picker</b> stops people from typing 31 February, and nobody mixes up 03/04 and 04/03.',
    exam: 'For <b>hierarchies</b> (folders, categories) the answer is <b>tree view</b>.',
    code: 'BINDER · CALENDAR · FAMILY · LIFT',
    game: sortG('Which control do you need?', 'Match the need to the control.', [['Choose your check-in day', 'd'], ['Folders inside folders', 'r'], ['Five groups of settings in one window', 't'], ['Text longer than the window', 's'], ['Categories with sub-categories', 'r'], ['Move between General and Sound settings', 't']], [['t', '📑 Tabs', BL], ['d', '📅 Date-picker', GR], ['r', '🌲 Tree view', OR], ['s', '📏 Scroll bar', PU]], 'Pages, dates, levels, or long content?')
  },

  /* ================= STEPS 8 TO 13 ================= */
  messages: {
    sec: 's813', num: '8', grp: 'Words and feedback', nav: 'Step 8 · Text and messages', title: 'Step 8 — Write clear text and messages',
    one: 'Say it <b>simply, clearly and politely</b>, for <b>this</b> user, with only what they <b>need</b>.',
    body: ul('All communications should <b>simply, clearly, and politely</b> provide the information to users.', 'The design must take into account the user’s <b>experience and knowledge</b>.', 'The design must take into account <b>how much information the user actually needs</b> to efficiently interact with the system.', '<b>Knowing the user is the first step</b> in choosing the proper words and creating acceptable messages and text.') + g2(mini('❌ Bad', '“Invalid input.”', 'bad'), mini('✅ Good', '“The phone number needs 10 digits. You typed 9.”', 'good')),
    more: ['❌ “FATAL ERROR 0x51” → ✅ “Your card has expired. Please try another card.”', '❌ “Wrong!” → ✅ “Please check your password.”'],
    use: '<b>Payment machine.</b> The customer sees “Your card has expired. Please try another card.” The <b>technician</b> sees the same event with the reader number and the error code, because he needs <b>more information</b>.',
    exam: '“What is the <b>first step</b> in choosing the proper words?” → <b>Knowing the user</b>.',
    code: 'S · C · P',
    game: sortG('Fix the message', 'Which messages follow Step 8?', [['Your file is saved.', 'g'], ['ERR_77: NULL PTR', 'b'], ['Please enter a date after today.', 'g'], ['You did it wrong again!', 'b'], ['No internet. Check your Wi-Fi and try again.', 'g'], ['Operation aborted.', 'b']], [['g', '✅ Simple, clear, polite', GR], ['b', '❌ Needs rewriting', PK]], 'Would your grandmother know what to do next?')
  },
  feedback: {
    sec: 's813', num: '9', nav: 'Step 9 · Feedback', title: 'Step 9 — Provide effective feedback and guidance and assistance',
    one: 'Always <b>answer the user</b>. Silence makes people press the button again.',
    body: g2(mini('⏱️ Acceptable response times', 'How fast must the answer come?'), mini('⏳ Dealing with time delays', 'What do we show while the user waits?'), mini('💡 Blinking for attention', 'Pull the eye to something urgent'), mini('🔔 The use of sound', 'Confirm or warn, even when the user looks away')) + '<p class="muted">The slide gives only these four headings. The explanations here are extra.</p>',
    more: ['Extra, from usability research (Jakob Nielsen): about <b>0.1 s</b> feels instant, about <b>1 s</b> keeps your thoughts together, after about <b>10 s</b> people want to do something else.', 'Blink <b>one</b> thing. If everything blinks, nothing is important.'],
    use: '<b>Uploading homework.</b> “Uploading… 63%, 5 seconds left” (<b>time delay</b>), then “✔ Submitted” with a soft sound (<b>sound</b>). Without it, students submit three times.',
    exam: 'List all four: <b>response times, time delays, blinking, sound</b>.',
    code: 'R · D · B · S',
    game: roundsG('Give the right feedback', 'What is the best design?', [
      ['A report needs 40 seconds.', ['Progress bar with time left', 'Show nothing', 'Make the whole screen blink'], 'Dealing with time delays.'],
      ['One patient’s heart rate is dangerous.', ['Blink only that number', 'Blink every number', 'Change nothing'], 'Blinking for attention works only if it is rare.'],
      ['A message was sent while the user looks away.', ['A short soft sound', 'A loud alarm for 1 minute', 'A longer menu'], 'The use of sound.'],
      ['You press a light switch in an app.', ['Answer at once', 'Answer after 4 seconds', 'Answer by email'], 'Acceptable response time.']])
  },
  world: {
    sec: 's813', num: '10', grp: 'The look', nav: 'Step 10 · International', title: 'Step 10 — Provide effective internationalization and accessibility',
    one: 'The same product must work for <b>other countries</b> and for <b>people with different abilities</b>.',
    body: g2(mini('📍 Localization', 'Adapt the product to a place'), mini('🔤 Words and text', 'Language, length, dates, prices'), mini('🖼️ Images and symbols', 'A symbol can mean something else in another country'), mini('🎨 Color, sequence and functionality', 'Meaning of colors, reading direction, how things work')) + '<p class="muted">The slide gives only these four headings. The explanations here are extra.</p>',
    more: ['Arabic reads right to left, so the <b>sequence</b> of the screen is mirrored.', 'German words are long, so the buttons must grow.', 'On Japanese stock charts <b>red</b> usually means <b>up</b>.'],
    use: '<b>Shop in Dubai and Berlin.</b> Arabic version: mirrored layout and AED. German version: 13.11.2025 and 1.250,50 €. Both: larger text and high contrast for <b>accessibility</b>.',
    exam: '<b>Internationalization</b> = prepare the design so it <b>can</b> change. <b>Localization</b> = change it for <b>one</b> place.',
    code: 'L · W · I · C',
    game: sortG('What has to change?', 'Match each change to its heading.', [['The date becomes 13.11.2025', 'w'], ['“Buy now” becomes «اشترِ الآن»', 'w'], ['The mailbox picture becomes a post horn', 'i'], ['A hand sign is replaced: it is rude there', 'i'], ['The layout is mirrored for Arabic', 'c'], ['Red no longer means “down”', 'c']], [['w', '🔤 Words and text', BL], ['i', '🖼️ Images and symbols', OR], ['c', '🎨 Color, sequence, functionality', PK]], 'Is it language, a picture, or color and order?')
  },
  icons: {
    sec: 's813', num: '11', nav: 'Step 11 · Graphics and icons', title: 'Step 11 — Create meaningful graphics, icons and images',
    one: 'A picture is good only if people <b>understand it without help</b>.',
    body: g2(mini('🖨️ Icons', 'Small pictures that stand for an object or an action'), mini('🎬 Multimedia', 'Images, sound, video and animation')) + '<p>The key word in the title is <b>meaningful</b>. <span class="muted">The slide gives only the two headings. The explanations here are extra.</span></p>',
    more: ['💾 means “save” only because everybody <b>learned</b> it.', 'A new icon needs a <b>label</b>.', 'Show <b>directions</b> with a map or animation, not a paragraph.'],
    use: '<b>Campus map.</b> As text: “go north, turn right, pass the café…”. As an <b>animation</b>: a dot walks the way. New students understand it in three seconds.',
    exam: 'Only two topics: <b>Icons</b> and <b>Multimedia</b>. Easy marks.',
    code: 'I · M',
    game: roundsG('Meaningful or not?', 'Choose the better design.', [
      ['The icon for Delete', ['🗑️', '◎', '⭐'], 'It looks like what it does.'],
      ['The icon for Search', ['🔍', '▣', '🎈'], 'People know it already.'],
      ['A completely new feature nobody knows', ['Icon with a label', 'Only a pretty shape', 'No icon and no text'], 'New icons need words.'],
      ['Explain how to fold a paper plane', ['Short animation', 'One long paragraph', 'A sound'], 'Multimedia shows the order of steps.']])
  },
  color: {
    sec: 's813', num: '12', nav: 'Step 12 · Colors', title: 'Step 12 — Choose the proper colors',
    one: 'Color can give <b>structure</b>, show a <b>category</b>, or make the screen <b>pleasant</b>, but only <b>to a limit</b>.',
    body: g3(mini('📐 Formatting aid', 'Color can provide better <b>structure and meaning</b> to a screen'), mini('🏷️ Visual code', 'A color code indicates what <b>category</b> the information falls into'), mini('😊 Other color uses', 'Color is thought to increase a screen’s <b>appeal</b> and make it more <b>pleasant</b>, <b>but to a limit</b>')),
    more: ['<b>Formatting aid:</b> a gray header row in a table.', '<b>Visual code:</b> traffic lights. Red = stop.', '<b>Over the limit:</b> every row has a different bright color.'],
    use: '<b>Timetable.</b> Light background per day (<b>formatting aid</b>). Exams red, classes blue, holidays green (<b>visual code</b>). Also write the word “Exam”, because some people cannot see the difference between red and green.',
    exam: 'Does the color tell you <b>what kind</b> of information it is? Then it is a <b>visual code</b>. Does it only separate areas? Then it is a <b>formatting aid</b>.',
    code: 'F · V · O',
    game: sortG('What is the color doing?', 'Sort the examples.', [['Gray header row in a table', 'f'], ['A light box around the address fields', 'f'], ['Red = exam, green = holiday', 'v'], ['Traffic light', 'v'], ['A nice blue background for fun', 'o'], ['A friendly welcome picture in warm colors', 'o']], [['f', '📐 Formatting aid', BL], ['v', '🏷️ Visual code', PK], ['o', '😊 Appeal', OR]], 'Structure, category, or just pleasant?')
  },
  layout: {
    sec: 's813', num: '13', nav: 'Step 13 · Layout', title: 'Step 13 — Organize and lay out windows',
    one: '<b>Too little</b> is inefficient, <b>too much</b> is confusing. Keep one decision on <b>one screen</b>.',
    body: '<h3>Amount of information</h3>' + ul('Present the <b>proper amount</b> of information on each screen.', 'Present <b>all information necessary</b> for performing an action or making a decision <b>on one screen, whenever possible</b>.') + g2(mini('📉 Too little', '<b>Inefficient</b>: many clicks, and you forget the last screen', 'bad'), mini('📈 Too much', '<b>Confusing</b>: you cannot find the button', 'bad')),
    more: ['❌ The delivery fee appears only on the last page: you could not decide with all the information.', '✅ Price, date and “Book” on the same screen.'],
    use: '<b>Flight booking.</b> Version A: one field per screen, 5 screens (<b>inefficient</b>). Version B: 24 fields on one screen (<b>confusing</b>). Version C: route, date, passengers, price and Book together. ✅',
    exam: 'Do not swap them: <b>little → inefficient</b>, <b>much → confusing</b>.',
    code: 'LITTLE = INEFFICIENT · MUCH = CONFUSING',
    game: sortG('Too little, just right, too much?', 'Judge each screen.', [['One question per page, 12 pages', 'l'], ['Price, date and Book together', 'r'], ['40 fields and 9 buttons', 'm'], ['You click Next five times to see the total', 'l'], ['All facts for the decision on one screen', 'r'], ['Ten menus open at once', 'm']], [['l', '📉 Too little', OR], ['r', '✅ Just right', GR], ['m', '📈 Too much', PK]], 'Many clicks, or a crowded screen?')
  },

  /* ================= CHAPTER 6 ================= */
  ch6over: {
    sec: 'ch6', num: '★', grp: 'Overview', nav: 'Chapter 6 overview', title: 'Chapter 6 overview — modeling, building, evaluation tools',
    one: 'First <b>model</b> it, then <b>build</b> it, then <b>evaluate</b> it, and <b>go back</b> if it is not good.',
    body: g3(mini('📐 Modeling tools', ['UML modeling', 'Case study: <b>The Library System</b>']), mini('🔨 Building tools', ['NetBeans: a visual development tool', 'Case study: <b>Contact Editor</b>']), mini('🔎 Evaluation tools', 'Check if the interface is good')) + '<p><b>Slide 7:</b> Modeling → Building → Evaluation, with arrows from Evaluation <b>back to Modeling and back to Building</b>. (Slide 1 is the title, with the cover of the book <i>Designing the User Interface</i>. Slide 6 is the list of topics, starting with Introduction.)</p>',
    more: ['Building a house: drawing → construction → inspection. A crack goes back to the builder. A house without stairs goes back to the architect.'],
    use: '<b>Clinic app.</b> The team draws it in UML, builds it in NetBeans, and tests it. Patients cannot find “Cancel”: the <b>build</b> is fixed. Patients did not want appointments but a queue: back to the <b>model</b>.',
    exam: 'Evaluation goes back to <b>both</b> modeling and building.',
    code: 'M · B · E',
    game: sortG('Which kind of tool?', 'Sort the topics of Chapter 6.', [['UML', 'm'], ['The Library System', 'm'], ['ArgoUML', 'm'], ['NetBeans', 'b'], ['Contact Editor', 'b'], ['Testing the screen with users', 'e']], [['m', '📐 Modeling', BL], ['b', '🔨 Building', OR], ['e', '🔎 Evaluation', GR]], 'Draw it, make it, or check it?')
  },
  layers: {
    sec: 'ch6', num: '1', grp: 'Introduction', nav: 'Layered architecture', title: 'Layered architecture',
    one: 'Your application stands on <b>five layers</b>. Each one uses the layer below it.',
    body: table(['Layer (top → bottom)', 'In simple words'], ['🍕 <b>Application</b>', 'Your program. It stands beside <b>all</b> layers, like a staircase'], ['5 · <b>Higher level tool</b>', 'GUI builders, frameworks'], ['4 · <b>UI toolkit</b>', 'Ready-made buttons, menus, sliders'], ['3 · <b>Window system</b>', 'Manages the windows'], ['2 · <b>OS</b>', 'Runs the programs'], ['1 · <b>Hardware</b>', 'Screen, mouse, keyboard']) + '<p class="muted">The slide gives the names of the layers. The “simple words” are extra.</p>',
    more: ['Pizza: field → farm → market → ready dough → frozen pizza → you eat. The higher you buy, the faster you eat, and the less you can change.'],
    use: '<b>You click Save.</b> The mouse sends a signal (<b>hardware</b>) → “button pressed” (<b>OS</b>) → which window? (<b>window system</b>) → the Save button (<b>toolkit</b>) → your file is saved (<b>application</b>).',
    exam: 'The order is the question: <b>Hardware → OS → Window System → UI Toolkit → Higher level tool</b>.',
    code: 'H · O · W · U · H · A',
    game: orderG('Build the tower from the bottom', 'Click the layers from the ground up.', ['Hardware', 'OS', 'Window system', 'UI toolkit', 'Higher level tool'])
  },
  ui: {
    sec: 'ch6', num: '2', nav: 'User ⟷ UI ⟷ Application', title: 'User ⟷ UI ⟷ Application',
    one: 'The <b>UI</b> is the <b>translator</b> between the user and the application, in <b>both directions</b>.',
    body: g3(mini('🧑‍🎓 User', 'Speaks human: “What is my balance?”'), mini('🖥️ UI', 'Translates both ways ⟷'), mini('⚙️ Application', 'Does the work: getBalance()')) + '<p>On slide 3 the arrows have <b>two heads</b> on both sides of the UI.</p>',
    more: ['A waiter: you never walk into the kitchen. The waiter takes your order there and brings the food back.'],
    use: '<b>ATM.</b> You press “Balance” (user → UI → application). The bank answers 412.5, and the screen shows “You have 412.50 AED” (application → UI → user).',
    exam: 'The user <b>never</b> talks directly to the application.',
    code: 'USER ⟷ UI ⟷ APP',
    game: orderG('Follow one question', 'You ask for your balance. Click the steps in order.', ['The user presses “Balance”', 'The UI sends the request', 'The application finds 412.5', 'The UI shows “You have 412.50”'])
  },
  software: {
    sec: 'ch6', num: '3', nav: 'Types of software', title: 'Types of application and system software',
    one: '<b>Application</b> software works for the <b>end user</b>. <b>System</b> software works for the <b>computer</b>.',
    body: g2(mini('👩‍💻 Application software', 'Performs information processing tasks for <b>end users</b>'), mini('⚙️ System software', 'Manages and supports operations of <b>computer systems and networks</b>')) + table(['General-purpose', 'Application-specific', 'System management', 'System development'], ['Software suites, web browsers, electronic mail, word processing, spreadsheets, database managers, presentation graphics, personal information managers, groupware', '<b>Business:</b> accounting, transaction processing, customer relationship management, enterprise resource planning, electronic commerce, etc.<br><b>Science and engineering</b><br><b>Education, entertainment,</b> etc.', 'Operating systems, network management programs, database management systems, application servers, system utilities, performance and security monitors', 'Programming language translators, programming editors and tools, computer-aided software engineering (CASE) packages']),
    more: ['Everyone uses it → <b>general-purpose</b>.', 'Only one field uses it → <b>application-specific</b>.', 'It keeps the computer running → <b>system management</b>.', 'It helps to write programs → <b>system development</b>.'],
    use: '<b>Hospital.</b> Email = general-purpose. Patient records = application-specific. Operating system = system management. The compiler that built it all = system development.',
    exam: 'Trap: database <b>managers</b> = general-purpose application. Database <b>management systems</b> = system management.',
    code: 'G · AS | M · D',
    game: sortG('End user or computer?', 'First split: application or system software?', [['Web browser', 'a'], ['Operating system', 's'], ['Spreadsheet', 'a'], ['Compiler', 's'], ['Accounting program', 'a'], ['Security monitor', 's'], ['Word processor', 'a'], ['CASE package', 's']], [['a', '👩‍💻 Application software', BL], ['s', '⚙️ System software', PK]], 'Who is it working for?')
  },
  events: {
    sec: 'ch6', num: '4', nav: 'Event-driven programming', title: 'Event-driven programming — the upside-down library',
    one: 'Normally <b>you call</b> the library. In an event-driven program, the <b>GUI shell calls you</b>.',
    body: table(['', '📚 A program using a library', '🖱️ An event-driven program'], ['On top', 'Your application', 'GUI “shell” (written by Visual Basic)'], ['<b>Control stays in…</b>', '<b>your application</b>', '<b>the GUI shell</b>'], ['Below', 'Library (written by someone else)', 'Your application (written as a <b>set of event procedures</b>)'], ['Between them', 'Procedure calls', 'Procedure calls']),
    more: ['Library = a cookbook: you open it when you want.', 'Event-driven = a restaurant kitchen: you cook when the bell rings.'],
    use: '<b>Calculator app.</b> You write only small procedures: Button1_Click, Button2_Click. The <b>shell</b> waits. When the user clicks 2, the shell calls <b>your</b> procedure.',
    exam: 'One question decides it: <b>who has the control?</b> Library → you. Event-driven → the GUI shell.',
    code: '“DON’T CALL US, WE’LL CALL YOU”',
    game: sortG('Library or event-driven?', 'Sort the facts from slide 5.', [['Control stays in your application', 'l'], ['You call sqrt() when you want', 'l'], ['The library is written by someone else', 'l'], ['Control stays in the GUI shell', 'e'], ['Your code is a set of event procedures', 'e'], ['Looks like an upside-down library', 'e']], [['l', '📚 Using a library', BL], ['e', '🖱️ Event-driven', OR]], 'Who calls whom?')
  },
  cycle: {
    sec: 'ch6', num: '5', nav: 'Interaction design model', title: 'An interaction design model',
    one: 'Four activities in a <b>loop</b>. The only door to the <b>final product</b> is <b>Evaluate</b>.',
    body: table(['From', 'You can go to'], ['Identify needs / establish requirements', '(Re)Design'], ['(Re)Design', 'Identify needs, Build'], ['Build an interactive version', '(Re)Design, Evaluate'], ['<b>Evaluate</b>', 'Identify needs, (Re)Design, <b>Final product</b>']),
    more: ['“(Re)” is in brackets because you will come back and design <b>again</b>.', 'Cooking soup: taste it before you serve it.'],
    use: '<b>Bus app.</b> Needs: “When is my bus?” → design on paper → clickable version → test with 5 students. They do not see the timetable → <b>redesign</b> → test again → <b>final product</b>.',
    exam: 'You <b>cannot</b> go from Build directly to the final product.',
    code: 'I · D · B · E → F',
    game: orderG('One clean trip around the model', 'Click the activities in order.', ['Identify needs / establish requirements', '(Re)Design', 'Build an interactive version', 'Evaluate', 'Final product'])
  },
  uml: {
    sec: 'ch6', num: '6', grp: 'Modeling tools', nav: 'Modeling tools and UML', title: 'User-interface modeling tools — UML and ArgoUML',
    one: 'A UI model shows <b>how the user communicates</b> with the system and <b>how the system responds</b>.',
    body: ul('A <b>user interface model</b> is a representation of <b>how the user(s) communicate</b> with an interactive system and also <b>how the system responds</b>.', 'Currently, the <b>Unified Modeling Language (UML)</b> is the <b>standard language</b> for <b>object-oriented modeling</b> of software applications.', 'The user interface, <b>as a significant part of most applications</b>, should also be modeled using UML.', '<b>ArgoUML</b> is a <b>powerful yet easy-to-use</b> software tool that supports UML.', 'The slide says: download and install the most recent version from argouml.tigris.org.'),
    more: ['The library steps in the animation are an example made for this page.', 'Link update: ArgoUML moved to GitHub: <a href="https://github.com/argouml-tigris-org/argouml" target="_blank" rel="noopener">argouml-tigris-org/argouml</a>.'],
    use: '<b>Library System.</b> The student scans a card (<b>user communicates</b>). The system shows a welcome and the return date (<b>system responds</b>). Draw it in UML <b>before</b> writing code.',
    exam: '<b>UML = the language. ArgoUML = the tool.</b> Do not swap them.',
    code: 'U · M · L',
    game: sortG('User or system?', 'In the library: who does it?', [['Scans the card', 'u'], ['Shows “Welcome”', 's'], ['Scans the book', 'u'], ['Checks that the book is free', 's'], ['Presses “Borrow”', 'u'], ['Shows the return date', 's']], [['u', '🧑‍🎓 User communicates', BL], ['s', '🖥️ System responds', GR]], 'Person or machine?')
  },
  criteria: {
    sec: 'ch6', num: '7', grp: 'Building tools', nav: 'The 6 criteria', title: 'User-interface building tools — the 6 criteria',
    one: 'No tool is the best at everything. Choosing one is a <b>tradeoff between six criteria</b>.',
    body: g2(mini('First three', ['Support <b>cross-platform</b> development', '<b>Learning time</b>', '<b>Building time</b>']), mini('Last three', ['<b>Methodology</b> imposed or advised', '<b>Communication</b> with other subsystems', '<b>Extensibility</b>'])),
    more: ['<b>Cross-platform:</b> does it run on Windows, Mac and Linux?', '<b>Learning time:</b> how long until I can use it?', '<b>Building time:</b> how long to make one screen?', '<b>Extensibility:</b> can I add my own parts?'],
    use: '<b>Hackathon or bank?</b> For a hackathon tonight, <b>learning time</b> and <b>building time</b> matter most. For a bank, <b>communication with other subsystems</b> matters most.',
    exam: 'Write the word <b>“tradeoff”</b> in your answer, then the six criteria. (The points in the animation are invented.)',
    code: 'C · L · B · M · C · E',
    game: sortG('Which criterion is it?', 'Match the question to the criterion.', [['Will it run on Mac and Windows?', 'c'], ['Can we learn it in one week?', 'l'], ['How fast can we make one screen?', 'b'], ['Does it force us to work in one way?', 'm'], ['Can it talk to our database?', 'o'], ['Can we add our own widgets?', 'e']], [['c', '💻 Cross-platform', BL], ['l', '🎓 Learning time', GR], ['b', '⏱️ Building time', OR], ['m', '📏 Methodology', PU], ['o', '🔌 Communication', TE], ['e', '🧩 Extensibility', PK]], 'Find the key word in the question.')
  },
  netbeans: {
    sec: 'ch6', num: '8', nav: 'NetBeans vs .NET', title: 'Visual development tools — NetBeans vs Visual Studio .NET',
    one: '<b>.NET</b> = many <b>languages</b>, one home (Windows). <b>Java / NetBeans</b> = one language, many <b>platforms</b>.',
    body: table(['', '🟦 Microsoft Visual Studio .NET', '☕ Sun NetBeans for Java'], ['Easy-to-use tools to build UIs', '✔', '✔'], ['GUI builder that <b>dramatically reduces building time</b>', '✔', '✔'], ['Languages', 'C++, Visual Basic, C# and a large number of others (<b>language-neutral</b>)', 'Java'], ['Good side', 'Cuts <b>training costs</b>, simplifies <b>porting</b> of existing programs', '<b>Cross-platform</b>: Java has no competitors there'], ['Weak side', 'Deeply <b>tied to the Windows platform</b>', '']),
    more: ['A GUI builder lets you <b>drag</b> a button onto the window. It writes the code for you.', 'Today (extra): modern .NET also runs on Mac and Linux, and NetBeans is now an Apache project. <b>In the exam, answer like the slide.</b>'],
    use: '<b>Two companies.</b> Company A has C++ and Visual Basic programmers and only Windows PCs → <b>.NET</b>. Company B needs one program for Windows, Mac and Linux → <b>Java with NetBeans</b>.',
    exam: '<b>Language-neutral</b> is not <b>platform-neutral</b>. That is the whole point of slide 11.',
    code: '.NET = LANGUAGES · JAVA = PLATFORMS',
    game: roundsG('Which tool would you choose?', 'Answer like the slide.', [
      ['The team knows C++, C# and Visual Basic, and everyone uses Windows.', ['Visual Studio .NET', 'NetBeans for Java', 'ArgoUML'], 'Language-neutral, and lower training costs.'],
      ['One program must run on Windows, Mac and Linux.', ['Java with NetBeans', 'Visual Studio .NET', 'ArgoUML'], 'Cross-platform is the strength of Java.'],
      ['What do both GUI builders reduce?', ['Building time', 'The number of users', 'The need to test'], 'Dramatically, says the slide.'],
      ['.NET is tied to…', ['the Windows platform', 'the Java language', 'the UML language'], 'That makes it less attractive for cross-platform work.']])
  }
};

/* Case scenarios for the quiz: a real situation, then pick the answer (right answer first) */
const CASES = [
  ['m4', 'A clinic’s menu lists its 30 departments from A to Z. Patients wait a long time before they click, and they often click the wrong item.', 'What should the designer do first?', ['Consider the task-related objects and actions', 'Make the menu bar red', 'Add a sound to every item', 'Move the menu to the bottom'], 'This is the key to menu-structure design (slide 3).'],
  ['m4', 'In a shop, “Football shoes” can be reached from Sport and also from Shoes. There is no link that goes back up.', 'Which menu structure is this?', ['Acyclic network', 'Tree structure', 'Cyclic network', 'Linear sequence'], 'Two parents and no loop (slide 4).'],
  ['m4', 'A form asks: “Which allergies do you have? Choose all that apply.”', 'Which control is correct?', ['Check boxes', 'Radio buttons', 'A binary menu', 'A slider'], 'Check boxes allow one or more items (slide 7).'],
  ['m4', 'Omar clicks “Font...” and expects something to change immediately. A window opens and asks for style and size.', 'Which sign could have warned him?', ['The three dots', 'The underlined letter', 'The gray color', 'The menu bar'], 'Ellipsis indicates a dialogue box (slide 13).'],
  ['m4', 'Layla right-clicks a photo and sees “Crop”. She right-clicks the text and sees “Font”.', 'Why are the menus different?', ['Pop-up contents depend on where the cursor is', 'Pull-down menus change every day', 'Her mouse is broken', 'Cascading menus are random'], 'Slide 12.'],
  ['m4', 'A travel site shows 60 countries in one column. Users complain about scrolling.', 'What is the best change?', ['A two-dimensional menu', 'A linear sequence', 'A binary menu', 'Smaller letters'], 'It minimizes scrolling and gives a single-screen overview (slide 19).'],
  ['m4', 'Huda works in the spreadsheet and prints with Ctrl+P, without opening any menu.', 'What is this called?', ['Menu bypass', 'Menu presentation', 'Tiled menu', 'Binary menu'], 'Networked menus are often realized through keyboard shortcuts (slide 26).'],
  ['s57', 'A translator wants to see the original text and the translation all the time, with nothing hidden.', 'Which window style fits?', ['Tiled', 'Overlapping', 'Cascading', 'Pop-up'], 'Tiled windows do not cover each other (slide 29).'],
  ['s57', 'When Ali closes his drawing, the small “Brush settings” window closes too.', 'Brush settings is a…', ['secondary window', 'primary window', 'tiled window', 'cascading window'], 'It is dependent upon a primary window (slide 32).'],
  ['s57', 'In a game, the player must keep the cursor on a car that is driving away.', 'Which device task is it?', ['Track', 'Point', 'Draw', 'Orient'], 'Track = follow a moving object (slide 35).'],
  ['s57', 'A shop wants customers to write why they return a product. Answers are very different and can be short or long.', 'Which control fits?', ['A multiple-line text box', 'Radio buttons', 'A spin box', 'A palette'], 'Unlimited, difficult to categorize, different lengths (slide 38).'],
  ['s57', 'In a word processor you can pick font size 12 or 14 from a closed list, or type 13.', 'Which control is this?', ['Drop-down combo box', 'List box', 'Radio buttons', 'Read-only text box'], 'Typed entry or selection, and the list may be closed (slide 42).'],
  ['s57', 'A paint program shows 48 color squares, and you click one.', 'Which control is this?', ['Palette', 'Tree view', 'Check box', 'Tabs'], 'A series of graphical alternatives (slide 39).'],
  ['s813', 'A student sees: “Exception 409: constraint violated.” She does not know what to do.', 'Which step was forgotten?', ['Step 8: clear text and messages', 'Step 5: windows', 'Step 6: device controls', 'Step 12: colors'], 'Messages must be simple, clear and polite (slide 49).'],
  ['s813', 'A website needs 30 seconds to prepare a file. It shows nothing, and users press the button five times.', 'What is missing?', ['Feedback for a time delay', 'A cascading window', 'A palette', 'A visual code'], 'Dealing with time delays (slide 50).'],
  ['s813', 'An app is translated into Arabic, but the Back arrow still points as it did in English.', 'What did the team forget?', ['Sequence', 'Response time', 'Multimedia', 'Amount of information'], 'Color, sequence and functionality (slide 51).'],
  ['s813', 'In a hospital list, red rows are always emergency patients.', 'How is color used?', ['As a visual code', 'As a formatting aid', 'Only for appeal', 'For localization'], 'The color shows the category (slide 53).'],
  ['s813', 'To buy one ticket, the user clicks through nine screens with one field each.', 'This design is…', ['inefficient, too little information per screen', 'confusing, too much information per screen', 'perfect, one field is best', 'a visual code'], 'Too little is inefficient (slide 54).'],
  ['ch6', 'A programmer writes only small procedures such as Save_Click. Another program waits for the user and calls them.', 'Where does the control stay?', ['In the GUI shell', 'In the programmer’s application', 'In the hardware', 'In the library'], 'Event-driven program (Ch 6, slide 5).'],
  ['ch6', 'A team finished an interactive version and wants to ship it tomorrow without testing.', 'Which activity are they skipping?', ['Evaluate', 'Identify needs', '(Re)Design', 'Build an interactive version'], 'Only Evaluate leads to the final product (Ch 6, slide 8).'],
  ['ch6', 'A company buys a program that is used only for accounting.', 'Which type of software is it?', ['Application-specific', 'General-purpose', 'System management', 'System development'], 'It serves one field: business (Ch 6, slide 4).'],
  ['ch6', 'Before coding, the team draws how the student talks to the library system and how the system answers.', 'What did they make?', ['A user interface model', 'A UI toolkit', 'A window system', 'A GUI builder'], 'Ch 6, slide 9.'],
  ['ch6', 'A startup asks: “Can we finish the first screens by Friday with this tool?”', 'Which criterion do they care about?', ['Building time', 'Extensibility', 'Methodology', 'Cross-platform development'], 'One of the six criteria (Ch 6, slide 10).'],
  ['ch6', 'A company wants one program for Windows, Mac and Linux.', 'According to the slide, what is the stronger choice?', ['Java with NetBeans', 'Visual Studio .NET', 'ArgoUML', 'Visual Basic'], '.NET is deeply tied to the Windows platform (Ch 6, slide 11).']
];
