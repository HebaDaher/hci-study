/* The original pictures from the slides: topic, then [slide, caption] */
const PICTURES = {
  struct: [['A4', 'The five shapes: single, linear sequence, tree, acyclic network, cyclic network.'], ['A5', 'Linear: Home, Page 2, Page 3… in a fixed order.'], ['A6', 'Contextual: pages linked by meaning, not by number.']],
  museum: [['A8', 'A drop-down list, closed and open.'], ['A9', 'An Edit menu: gray items, shortcuts on the right, dots.'], ['A10', 'A cascading menu in a word processor, and a download box.'], ['A11', 'The boot options menu: keyboard only.']],
  pulldown: [['A13', 'Learn the four labels: menu bar, pull-down menu, cascading menu, ellipsis.'], ['A16', 'A dialogue box: “Open”.']],
  toolbar: [['A14', 'Tool bars contain images.'], ['A17', 'An iconic menu: the whole menu is pictures.']],
  popup: [['A15', 'The pop-up menu appears on the selected cell.']],
  slider: [['A18', 'A slider inside a menu changes the width of the rectangle.']],
  twod: [['A20', 'A two-dimensional menu: 20 grocery departments on one screen.'], ['A21', 'Lists and a clickable map of Europe.']],
  keys: [['A22', 'The underlined letters: Alt + f for File, Alt + o for Format.']],
  terms: [['A23', 'Practise the labels: cover the green words and name each part.']],
  hier: [['A24', 'Menu 1 to Menu 10.'], ['A25', 'Office Automation as a hierarchy.'], ['A27', 'A nested list of links.']],
  network: [['A26', 'Help, Print and Quit connect to every program.']],
  styles: [['A29', 'Tiled windows.'], ['A30', 'Overlapping windows.'], ['A31', 'Cascading windows, in a regular progression.']],
  wtypes: [['A32', 'Left: a primary window. Right: a secondary window.'], ['A33', 'A dialog box: “Save As”.'], ['A34', 'A pop-up window with additional information.']],
  button: [['A37', 'Command buttons, toolbar buttons and a symbol button.']],
  text: [['A38', 'Single boxes, split boxes, and boxes with the signs inside.']],
  select: [['A39', 'Radio buttons, check boxes and a palette.'], ['A40', 'List boxes, drop-down lists, and a pop-up list box closed and open.']],
  combo: [['A41', 'Top: spin boxes. Bottom: combo boxes.'], ['A42', 'A drop-down combo box, closed and opened.']],
  slparts: [['A45', 'Practise the labels: shaft, arm, detent, buttons, scale, text box.']],
  others: [['A46', 'Tabs: Keyboard, Sound, Display, Mouse, General.'], ['A47', 'A date-picker.'], ['A48', 'A tree view and a scroll bar.']],
  ch6over: [['B7', 'Evaluation goes back to building and to modeling.']],
  layers: [['B2', 'The application stands beside every layer.']],
  ui: [['B3', 'The arrows have two heads.']],
  software: [['B4', 'The full chart of software types.']],
  events: [['B5', 'Compare who is on top, and where the control stays.']],
  cycle: [['B8', 'Follow the arrows: only Evaluate leads to the final product.']]
};
const picSrc = s => `img/${s[0] === 'B' ? 'ch6_' : ''}slide${s.slice(1)}.jpg`, picName = s => `${s[0] === 'B' ? 'Ch 6, slide' : 'Slide'} ${s.slice(1)}`;
const ALLPICS = Object.values(PICTURES).flat();
const picsHtml = id => PICTURES[id] ? `<div class="pics ${PICTURES[id].length === 1 ? 'one' : PICTURES[id].length === 4 ? 'four' : ''}">${PICTURES[id].map(([s, c]) => `<figure><button class="figure" data-pic="${s}" aria-label="Enlarge ${picName(s)}"><img src="${picSrc(s)}" alt="${picName(s)}: ${c}" width="1100" height="825" loading="lazy"></button><figcaption class="caption"><b>${picName(s)}</b> — ${c}</figcaption></figure>`).join('')}</div>` : '';

/* Click a picture to enlarge it, then use the arrows */
const lightbox = (() => {
  const d = el('<dialog class="lb"><img alt=""><p></p><div class="btn-row"><button class="btn alt pv">← Previous</button><button class="btn cl">Close</button><button class="btn alt nx">Next →</button></div></dialog>'); document.body.append(d); let i = 0;
  const dr = () => { const [s, c] = ALLPICS[i]; $('img', d).src = picSrc(s); $('img', d).alt = `${picName(s)}: ${c}`; $('p', d).innerHTML = `<b>${picName(s)}</b> — ${c}`; };
  const mv = n => { i = (i + n + ALLPICS.length) % ALLPICS.length; dr(); };
  $('.pv', d).onclick = () => mv(-1); $('.nx', d).onclick = () => mv(1); $('.cl', d).onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); };
  d.onkeydown = e => { if (e.key === 'ArrowRight') mv(1); if (e.key === 'ArrowLeft') mv(-1); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-pic]'); if (b) { i = ALLPICS.findIndex(x => x[0] === b.dataset.pic); dr(); d.showModal(); } });
  return d;
})();
