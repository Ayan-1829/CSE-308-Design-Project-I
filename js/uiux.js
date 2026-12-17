/* ===================== uiux.js : topic 9's explorable figures and self-study tools =====================
   Loaded only by topics/09-…html, after figs.js and demos.js (uses h, sv, clear, seg, tsw, tabs, demoBox, D, TX, L).

   explorer(root, {id, title, sub, draw, spots, quiz})
     draw()  -> an <svg class="dg"> whose parts are wrapped in XF.spot('id', …)
     spots   =  [{id, name, text, link:[ids]}]   pop-up of each part (D.tip with a name: hover, tap or Tab); link: parts
                that light up together with it
     quiz    =  [{q, a:'spot id' | ['id','id'], w}]   "Test yourself": the reader clicks the part that answers q
   All wording is plain text (no HTML): Bengali pairs are in _levels/09-….py (BN table). Text inside figures stays English. */

const XF = (() => {
  const r = (x, y, w, hh, cls, rx) => sv('rect', { x, y, width: w, height: hh, rx: rx == null ? 4 : rx, class: cls });
  const s = (x, y, t, c, a, size) => { const e = TX(x, y, t, c || 'dg-s', a || 'start'); if (size) e.style.fontSize = size + 'px'; return e; };
  const path = (d, cls) => sv('path', { d, class: cls || 'dg-ln' });
  const btn = (x, y, w, hh, t, pri) => [r(x, y, w, hh, pri ? 'xf-pri' : 'dg-wf', 6), s(x + w / 2, y + hh / 2, t, 'dg-t2' + (pri ? ' dg-onfill' : ''), 'middle')];
  /* one part of a figure: its drawing, then a transparent area on top that gets the red outline */
  function spot(id, x, y, w, hh, kids) {
    return sv('g', { class: 'xf-spot', 'data-xf': id }, kids || [], sv('rect', { x, y, width: w, height: hh, rx: 5, class: 'xf-hit' }));
  }
  /* the numbers sit above everything and never catch the pointer */
  const badge = (n, x, y) => sv('g', { class: 'xf-badge' }, sv('circle', { cx: x, cy: y, r: 8.5 }), TX(x, y, String(n)));
  return { r, s, path, btn, spot, badge };
})();

const XFREG = {};
document.addEventListener('dgtip', (e) => {
  const k = (e.detail && e.detail.getAttribute('data-xfk') || '').split(':');
  if (XFREG[k[0]]) XFREG[k[0]](k[1]);
  if (k[0] && window.LV && LV.seen) LV.seen('uxfigs');
});

function explorer(root, o) {
  const by = {}; o.spots.forEach((x, i) => { by[x.id] = Object.assign({ n: i + 1 }, x); });
  const pic = h('div', { class: 'fig-box xf-pic' }), side = h('div', { class: 'xf-side' });
  const seen = new Set(); let mode = 'explore', qi = 0, right = 0, tries = 0, solved = false;
  const els = (id) => Array.from(pic.querySelectorAll('[data-xf="' + id + '"]'));
  const mark = (id, cls, on) => els(id).forEach((e) => e.classList.toggle(cls, on));

  function draw() {
    clear(pic); pic.append(o.draw());
    pic.querySelectorAll('[data-xf]').forEach((e) => {
      const x = by[e.getAttribute('data-xf')]; if (!x) return;
      e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button');
      if (mode === 'explore') { e.setAttribute('data-xfk', o.id + ':' + x.id); D.tip(e, x.text, x.name); }
      else e.setAttribute('aria-label', 'Part ' + x.n);
    });
  }
  const link = (id, on) => { const x = by[id]; if (x) [id].concat(x.link || []).forEach((k) => mark(k, 'xf-on', on)); };
  ['pointerover', 'focusin'].forEach((t) => pic.addEventListener(t, (e) => { const g = e.target.closest('[data-xf]'); if (g) link(g.getAttribute('data-xf'), true); }));
  ['pointerout', 'focusout'].forEach((t) => pic.addEventListener(t, (e) => { const g = e.target.closest('[data-xf]'); if (g) link(g.getAttribute('data-xf'), false); }));
  const hit = (g) => { if (mode === 'explore') DGTIP.show(g); else answer(g.getAttribute('data-xf')); };
  pic.addEventListener('click', (e) => { const g = e.target.closest('[data-xf]'); if (g) hit(g); });
  pic.addEventListener('keydown', (e) => {
    const g = e.target.closest && e.target.closest('[data-xf]');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); hit(g); }
  });

  /* ---- explore: the list fills in as parts are opened ---- */
  function list() {
    clear(side);
    const all = seen.size === o.spots.length;
    side.append(h('div', { class: 'xf-count' }, h('div', { class: 'xf-num', 'data-no-i18n': '' }, seen.size + ' / ' + o.spots.length), h('div', null, 'parts explored')),
      h('ol', { class: 'xf-list' }, o.spots.map((x, i) => {
        const on = seen.has(x.id);
        const b = h('button', { type: 'button', class: 'xf-item' + (on ? ' on' : ''), onclick: () => { const g = els(x.id)[0]; if (g) DGTIP.show(g); } },
          h('span', { class: 'xf-n', 'aria-hidden': 'true', 'data-no-i18n': '' }, String(i + 1)), h('span', { class: 'xf-name' }, on ? x.name : 'Not opened yet'), on ? h('span', { class: 'xf-ok', 'aria-hidden': 'true' }, '✓') : null);
        ['pointerenter', 'focus'].forEach((t) => b.addEventListener(t, () => link(x.id, true)));
        ['pointerleave', 'blur'].forEach((t) => b.addEventListener(t, () => link(x.id, false)));
        return h('li', null, b);
      })));
    if (all) side.append(h('div', { class: 'xf-done' }, h('p', null, 'You have opened every part. Can you now find them without the labels?'), h('button', { type: 'button', class: 'btn pri', onclick: () => sw.set('test') }, 'Test yourself')));
  }
  XFREG[o.id] = (id) => { if (mode !== 'explore' || !by[id] || seen.has(id)) return; seen.add(id); list(); };

  /* ---- test yourself: a question, the reader clicks the part that answers it ---- */
  const ok = (id) => [].concat(o.quiz[qi].a).indexOf(id) >= 0;
  function ask() {
    clear(side); pic.querySelectorAll('.xf-right,.xf-wrong').forEach((e) => e.classList.remove('xf-right', 'xf-wrong'));
    solved = false; tries = 0;
    if (qi >= o.quiz.length) {
      side.append(h('div', { class: 'xf-num big', 'data-no-i18n': '' }, right + ' / ' + o.quiz.length), h('p', null, 'right at the first try.'),
        h('p', { class: 'small' }, right === o.quiz.length ? 'Now look at an app on your own phone and find the same things there.' : 'Open the parts you missed again, then take another round.'),
        h('div', { class: 'row tight' }, h('button', { type: 'button', class: 'btn pri', onclick: () => { qi = right = 0; ask(); } }, 'Another round'), h('button', { type: 'button', class: 'btn', onclick: () => sw.set('explore') }, 'Back to exploring')));
      return;
    }
    const fb = h('div', { class: 'xf-fb', 'aria-live': 'polite' });
    side.append(h('div', { class: 'xf-num', 'data-no-i18n': '' }, (qi + 1) + ' / ' + o.quiz.length), h('p', { class: 'gq' }, o.quiz[qi].q), h('p', { class: 'small muted' }, 'Click the part of the figure that answers it.'), fb);
    side.fb = fb;
  }
  function next() { qi++; ask(); }
  function solve(how) {
    solved = true; [].concat(o.quiz[qi].a).forEach((k) => mark(k, 'xf-right', true));
    clear(side.fb).append(h('p', { class: 'xf-good' }, h('b', null, how)), h('p', null, o.quiz[qi].w), h('button', { type: 'button', class: 'btn pri', onclick: next }, qi + 1 < o.quiz.length ? 'Next question' : 'See your result'));
    side.fb.querySelector('button').focus({ preventScroll: true });
  }
  function answer(id) {
    if (solved || qi >= o.quiz.length) return;
    tries++;
    if (ok(id)) { if (tries === 1) right++; mark(id, 'xf-wrong', false); solve(tries === 1 ? 'Yes, that is it.' : 'Yes, now you have it.'); return; }
    mark(id, 'xf-wrong', true); setTimeout(() => mark(id, 'xf-wrong', false), 1400);
    clear(side.fb).append(h('p', { class: 'xf-bad' }, h('b', null, 'Not that one. You clicked:')), h('p', null, by[id].name), h('button', { type: 'button', class: 'btn', onclick: () => solve('It is here:') }, 'Show me'));
  }

  const sw = seg([{ v: 'explore', l: 'Explore' }, { v: 'test', l: 'Test yourself' }], 'explore', (v) => { DGTIP.hide(); mode = v; pic.classList.toggle('xf-testing', v === 'test'); box.classList.toggle('xf-test', v === 'test'); draw(); if (v === 'test') { qi = right = 0; ask(); } else list(); });
  const box = demoBox(o.title, o.sub, h('div', { class: 'row xf-bar' }, sw.el, h('div', { class: 'xf-hint', 'data-new': 'uxfigs' }, h('div', null, 'Hover over a part, tap it, or move with Tab'))), h('div', { class: 'xf-grid' + (o.tall ? ' xf-tall' : '') }, pic, side));
  box.classList.add('xf'); root.append(box);
  draw(); list();
}

/* ---------------------------------------------------------------- 1. the layers under one screen */
DEMOS['ux-layers'] = (root) => explorer(root, {
  id: 'layers', title: 'Five layers under one screen', sub: 'A screen is only the top of a stack of decisions. The example is the CampusCare booking app of the worked project.',
  draw() {
    const { r, s, path, btn, spot, badge } = XF, k = [], Y = (i) => 20 + i * 72;
    const plane = (i, id, name, kids) => {
      const y = Y(i);
      k.push(spot(id, 12, y - 5, 462, 60, [sv('path', { d: `M166 ${y + 50} L214 ${y} H466 L418 ${y + 50} Z`, class: i < 2 ? 'dg-box dg-fill1' : 'dg-box dg-fill3' }), s(152, y + 26, name, 'dg-t', 'end'), kids]), badge(i + 1, 26, y + 25));
    };
    plane(0, 'surface', 'Surface', [s(232, Y(0) + 25, 'Aa', 'dg-t', 'start', 24), sv('circle', { cx: 292, cy: Y(0) + 25, r: 9, class: 'xf-pri' }), sv('circle', { cx: 316, cy: Y(0) + 25, r: 9, class: 'dg-press' }), btn(338, Y(0) + 12, 74, 26, 'Book', true)]);
    plane(1, 'skeleton', 'Skeleton', [r(226, Y(1) + 8, 60, 10, 'dg-wf2', 2), r(226, Y(1) + 24, 52, 18, 'dg-wf', 3), r(284, Y(1) + 24, 52, 18, 'dg-wf', 3), r(342, Y(1) + 24, 52, 18, 'dg-wf', 3)]);
    plane(2, 'structure', 'Structure', [[222, 276, 330, 384].map((x, i) => [r(x, Y(2) + 14, 30, 22, 'dg-box', 3), i ? L([[x - 24, Y(2) + 25], [x, Y(2) + 25]], { end: 'arrow' }) : null])]);
    plane(3, 'scope', 'Scope', [s(222, Y(3) + 17, '✓ book   ✓ cancel   ✓ reminder', 'dg-t2'), s(222, Y(3) + 36, '✗ billing   ✗ lab results', 'dg-s')]);
    plane(4, 'strategy', 'Strategy', [s(310, Y(4) + 17, 'For whom? Why?', 'dg-t2', 'middle'), s(310, Y(4) + 36, '40 minutes in the queue', 'dg-s', 'middle')]);
    k.push(spot('ui', 482, 14, 46, 136, [path('M486 20 H498 V144 H486'), s(504, 82, 'UI', 'dg-t')]), badge(6, 514, 28));
    k.push(spot('ux', 536, 14, 54, 352, [path('M540 20 H552 V360 H540'), s(558, 190, 'UX', 'dg-t')]), badge(7, 570, 342));
    k.push(s(300, 388, 'Build from the bottom up: every layer rests on the one below it.', 'dg-s', 'middle'));
    return D.svg(600, 402, 'Five stacked layers: strategy, scope, structure, skeleton and surface', k);
  },
  spots: [
    { id: 'surface', name: 'Surface: how does it look?', text: 'Colours, type, icons and pictures: the green Book button, the red “taken” label. It is decided last, in the mockup.' },
    { id: 'skeleton', name: 'Skeleton: where does each thing sit?', text: 'The free slots in the middle, the Book button under the thumb. You draw this layer as a wireframe.' },
    { id: 'structure', name: 'Structure: how do the screens connect?', text: 'Doctor, then time, then confirm, with a way back from each one. You draw this layer as a user flow.' },
    { id: 'scope', name: 'Scope: what is in, what is out?', text: 'Booking, cancelling and reminders are in; billing and lab results are out. This layer is your SRS.' },
    { id: 'strategy', name: 'Strategy: why, and for whom?', text: 'Students wait 40 minutes to see a doctor, and the centre wants a shorter queue. This layer comes from user research.' },
    { id: 'ui', name: 'UI: the layers people see', text: 'User interface work happens mostly in the top two layers. A beautiful surface cannot repair a wrong scope.', link: ['surface', 'skeleton'] },
    { id: 'ux', name: 'UX: all five layers', text: 'User experience is the whole stack. If one layer is wrong, people feel it, even when they cannot say why.', link: ['surface', 'skeleton', 'structure', 'scope', 'strategy'] }
  ],
  quiz: [
    { q: 'The team agrees: no billing in version 1. Which layer did they just decide?', a: 'scope', w: 'Scope says what the product does and what it leaves out. In this course it is written down in the SRS.' },
    { q: 'The Book button moves from the top corner to the bottom of the screen. Which layer changed?', a: 'skeleton', w: 'The same button with the same colour in a new place is a change of layout: the skeleton.' },
    { q: 'After choosing a time, patients now see a Confirm screen first. Which layer changed?', a: 'structure', w: 'A new step in the path from screen to screen is structure. The user flow has to be redrawn.' },
    { q: 'Interviews show that patients fear forgetting the visit. Which layer does this finding feed?', a: 'strategy', w: 'What people need is strategy. It may later add a reminder to the scope.' },
    { q: 'The “taken” label changes from pale grey to dark red. Which layer changed?', a: 'surface', w: 'Colour is surface. Nothing moved and nothing was added.' }
  ]
});

/* ---------------------------------------------------------------- 2. ten heuristics on one ATM screen */
DEMOS['heur-map'] = (root) => explorer(root, {
  id: 'heur', title: 'Where the ten heuristics live', sub: 'One ATM screen that follows all ten. Each number is the number of the heuristic in the table before.',
  draw() {
    const { r, s, path, btn, spot, badge } = XF, k = [r(3, 3, 594, 414, 'dg-box', 12), s(20, 29, 'GUB Bank', 'dg-t'), path('M3 54 H597', 'dg-ln dg-thin')];
    const at = [];
    const put = (n, id, x, y, w, hh, kids) => { k.push(spot(id, x, y, w, hh, kids)); at.push([n, x + 3, y + 3]); };
    put(1, 'h1', 168, 10, 204, 38, [s(270, 22, 'Step 2 of 3 · Amount', 'dg-t2', 'middle'), r(180, 35, 56, 6, 'xf-pri', 3), r(242, 35, 56, 6, 'xf-pri', 3), r(304, 35, 56, 6, 'dg-wf2', 3)]);
    put(10, 'h10', 402, 10, 184, 38, [s(494, 29, '? Which notes will I get?', 'dg-s dg-u', 'middle')]);
    put(2, 'h2', 16, 62, 330, 38, [s(28, 81, 'How much cash do you want?', 'dg-t', 'start', 19)]);
    put(6, 'h6', 16, 108, 330, 62, [r(24, 114, 152, 50, 'dg-box xf-sel', 6), s(34, 130, '● Savings ••4821', 'dg-t2'), s(48, 150, '12,500 Tk'), r(186, 114, 152, 50, 'dg-wf', 6), s(196, 130, '○ Current ••7710', 'dg-t2'), s(210, 150, '3,200 Tk')]);
    put(8, 'h8', 16, 180, 330, 134, [['500', '1,000', '2,000'], ['5,000', '10,000', 'Other']].map((row, j) => row.map((t, i) => [r(24 + i * 106, 188 + j * 62, 100, 54, t === 'Other' ? 'dg-box xf-sel' : 'dg-wf', 6), s(74 + i * 106, 215 + j * 62, t, 'dg-t', 'middle')])));
    put(7, 'h7', 362, 62, 222, 58, [r(369, 68, 208, 46, 'dg-wf', 6), s(473, 83, '★ Fast cash 2,000 Tk', 'dg-t2', 'middle'), s(473, 101, 'same as last time', 'dg-s', 'middle')]);
    put(5, 'h5', 362, 130, 222, 92, [s(372, 144, 'Other amount (Tk)', 'dg-t2'), r(370, 155, 206, 34, 'dg-box', 5), s(380, 172, '15,000', 'dg-t'), s(372, 206, 'Multiples of 500, up to 20,000')]);
    put(9, 'h9', 362, 232, 222, 70, [r(369, 238, 208, 58, 'dg-errbox', 5), s(380, 256, '! Only 12,500 Tk available.', 'dg-t2 dg-badt'), s(380, 277, 'Enter 12,500 or less.')]);
    put(3, 'h3', 16, 344, 250, 60, [btn(24, 351, 112, 46, '‹ Back'), btn(146, 351, 112, 46, 'Cancel')]);
    put(4, 'h4', 404, 344, 180, 60, [btn(411, 351, 166, 46, 'Continue', true)]);
    at.forEach((b) => k.push(badge(b[0], b[1], b[2])));
    return D.svg(600, 420, 'An ATM screen for choosing an amount, with ten numbered parts', k);
  },
  spots: [
    { id: 'h1', name: 'Visibility of system status', text: '“Step 2 of 3” tells the customer where they are and how much is left. Without it, people press twice or walk away too early.' },
    { id: 'h2', name: 'Match with the real world', text: 'The screen asks what a bank clerk would ask, in everyday words. “Initiate debit transaction” means the same but makes people stop and think.' },
    { id: 'h3', name: 'User control and freedom', text: 'Back and Cancel are on every screen, so a wrong touch costs nothing.' },
    { id: 'h4', name: 'Consistency and standards', text: 'The main action is always green, always bottom right and always called Continue. After two screens the hand finds it alone.' },
    { id: 'h5', name: 'Error prevention', text: 'The keypad has digits only, and the rule is shown before typing. Most wrong amounts never happen.' },
    { id: 'h6', name: 'Recognition rather than recall', text: 'The accounts are listed with their balance. The customer picks one instead of remembering a 13-digit number.' },
    { id: 'h7', name: 'Flexibility and efficiency', text: 'Regular customers take their usual amount with one touch. New customers can ignore the shortcut.' },
    { id: 'h8', name: 'Aesthetic and minimalist design', text: 'One question and six amounts. Adverts or news would compete with the one thing the customer came for.' },
    { id: 'h9', name: 'Help users recover from errors', text: 'The message says what is wrong and what to do next. “ERR 0x1F” says neither.' },
    { id: 'h10', name: 'Help and documentation', text: 'A short answer waits where the question comes up, not in a manual that nobody reads at a cash machine.' }
  ],
  quiz: [
    { q: '“How many more steps are there?” What answers this customer?', a: 'h1', w: 'The step counter: visibility of system status.' },
    { q: 'Somebody touched Withdraw by mistake. Where do they get out?', a: 'h3', w: 'Back and Cancel: user control and freedom.' },
    { q: 'A customer has forgotten the account number. What saves them?', a: 'h6', w: 'The list of accounts: recognition rather than recall.' },
    { q: 'Somebody wants 750 Tk. What stops this mistake before it is made?', a: 'h5', w: 'The rule beside the field: error prevention. FR-3.1.1 allows multiples of 500 only.' },
    { q: 'The amount is more than the balance. What tells the customer how to go on?', a: 'h9', w: 'The message names the problem and a way forward: help users recover from errors.' },
    { q: 'A customer comes every day and is in a hurry. What was made for them?', a: 'h7', w: 'Fast cash: flexibility and efficiency of use.' },
    { q: 'What would feel wrong if it jumped to the left on the next screen?', a: 'h4', w: 'The main button. Its fixed place is consistency and standards.' }
  ]
});

/* ---------------------------------------------------------------- 3. find the problems yourself */
DEMOS['ux-bugs'] = (root) => {
  const P = [
    { id: 'title', hint: 'Read the top line aloud. Would a patient say this?', name: 'A title nobody understands', why: 'It is the developers’ name for the screen, not the patient’s goal (heuristic 2).', fix: 'Now it says “Book a visit”, with a way back.' },
    { id: 'ad', hint: 'What on this screen has nothing to do with the visit?', name: 'An advert in the middle of the task', why: 'It blinks, it competes with the booking and it costs trust (heuristic 8).', fix: 'The space now shows the step the patient is on.' },
    { id: 'code', hint: 'Which field asks for something you would have to look up?', name: 'A code to remember', why: 'Patients know the doctor’s name, not an 8-digit code (heuristic 6).', fix: 'A list of doctors by name and department.' },
    { id: 'date', hint: 'Which field lets you type nonsense?', name: 'A date in any format', why: '12/1 can be 12 January or 1 December. The mistake is only found later (heuristic 5).', fix: 'Three days to tap. A wrong date is impossible.' },
    { id: 'slots', hint: 'Cover the colours with your hand. What is left?', name: 'Colour carries the whole meaning', why: 'Nothing says whether red is free or taken, and many people cannot tell red from green.', fix: 'The words “free” and “taken” say it without colour.' },
    { id: 'pale', hint: 'Lean back one metre. What can you no longer read?', name: 'Pale grey on white', why: 'The most important advice on the screen has the lowest contrast: about 1.7 : 1 instead of 4.5 : 1.', fix: 'Dark text, and the advice is written as an instruction.' },
    { id: 'err', hint: 'Something went wrong. Do you know what to do now?', name: 'An error code', why: 'It names neither the problem nor a way out (heuristic 9).', fix: 'It says what happened and what to do next (FR-2.3).' },
    { id: 'btns', hint: 'Which button would you hit if you were in a hurry?', name: 'The dangerous button is the biggest', why: 'Size and colour say “press me” on the action nobody wants. The real goal is a tiny word.', fix: 'Booking is the large button; Cancel is there but quiet.' }
  ];
  const OK = { patient: 'This part works: the app already knows who is signed in, so the patient types nothing.' };
  let fixed = false, hint = 0; const found = [];
  const pic = h('div', { class: 'fig-box xf-pic' }), side = h('div', { class: 'xf-side' }), fb = h('div', { class: 'xf-fb', 'aria-live': 'polite' });
  function phone() {
    const { r, s, btn, spot, badge } = XF, k = [r(6, 4, 278, 432, 'dg-box', 20)];
    const put = (id, y, hh, kids) => { k.push(spot(id, 14, y, 262, hh, kids)); };
    const field = (y, t) => [r(24, y, 242, 26, 'dg-wf', 4), s(34, y + 13, t)];
    if (!fixed) {
      put('title', 14, 30, s(24, 29, 'APPT MODULE v2.3', 'dg-t'));
      put('ad', 50, 34, [r(20, 53, 250, 28, 'xf-ad', 3), s(145, 67, '★ WIN A FREE PHONE! TAP! ★', 'dg-t2 xf-dark', 'middle')]);
      put('patient', 90, 24, s(24, 102, 'Patient: Rahima Khatun'));
      put('code', 118, 48, [s(24, 128, 'Doctor code (8 digits)', 'dg-t2'), field(137, '_ _ _ _ _ _ _ _')]);
      put('date', 170, 48, [s(24, 180, 'Date', 'dg-t2'), field(189, 'type it any way you like')]);
      put('slots', 222, 50, [s(24, 232, 'Time', 'dg-t2'), [['10:00', 'xf-red'], ['10:20', 'xf-green'], ['10:40', 'xf-red']].map(([t, c], i) => [r(24 + i * 83, 241, 76, 28, c, 4), s(62 + i * 83, 255, t, 'dg-t2 dg-onfill', 'middle')])]);
      put('pale', 276, 24, s(24, 288, 'No food 8 h before a blood test', 'dg-s xf-pale'));
      put('err', 304, 32, [r(20, 306, 250, 28, 'dg-errbox', 4), s(32, 320, 'Error 409', 'dg-t2 dg-badt')]);
      put('btns', 342, 84, [btn(24, 348, 242, 44, 'Delete everything', true), s(24, 408, 'book', 'dg-s dg-u')]);
    } else {
      put('title', 14, 30, s(24, 29, '‹  Book a visit', 'dg-t'));
      put('ad', 50, 34, [s(24, 62, 'Step 2 of 3 · Doctor and time', 'dg-t2'), r(24, 74, 78, 5, 'xf-pri', 2), r(106, 74, 78, 5, 'xf-pri', 2), r(188, 74, 78, 5, 'dg-wf2', 2)]);
      put('patient', 90, 24, s(24, 102, 'Patient: Rahima Khatun'));
      put('code', 118, 48, [s(24, 128, 'Doctor', 'dg-t2'), field(137, 'Dr. Farhana Islam, Medicine   ▾')]);
      put('date', 170, 48, [s(24, 180, 'Day', 'dg-t2'), ['Sun 12 Jan', 'Mon 13', 'Tue 14'].map((t, i) => [r(24 + i * 83, 189, 76, 26, i ? 'dg-wf' : 'dg-box xf-sel', 4), s(62 + i * 83, 202, t, i ? 'dg-s' : 'dg-t2', 'middle')])]);
      put('slots', 222, 50, [s(24, 232, 'Time', 'dg-t2'), [['10:00 free'], ['10:20 free', 1], ['10:40 taken', 2]].map(([t, c], i) => [r(24 + i * 83, 241, 76, 28, c === 1 ? 'dg-box xf-sel' : c === 2 ? 'dg-wf2' : 'dg-box', 4), s(62 + i * 83, 255, t, c === 1 ? 'dg-t2' : 'dg-s', 'middle', 11.5)])]);
      put('pale', 276, 24, s(24, 288, 'Blood test? No food 8 hours before.', 'dg-s dg-b'));
      put('err', 304, 32, [r(20, 306, 250, 28, 'dg-errbox', 4), s(28, 320, '! 10:40 was just taken. Pick another.', 'dg-t2 dg-badt')]);
      put('btns', 342, 84, [btn(24, 346, 242, 42, 'Book Sunday 10:20', true), btn(24, 393, 242, 30, 'Cancel')]);
    }
    found.forEach((id, i) => { const g = k.find((e) => e.getAttribute && e.getAttribute('data-xf') === id), b = g.querySelector('.xf-hit'); if (!fixed) k.push(badge(i + 1, 272, +b.getAttribute('y') + 10)); });
    return D.svg(290, 440, fixed ? 'The repaired booking screen' : 'A booking screen with eight problems', k);
  }
  function draw() {
    clear(pic); pic.append(phone());
    pic.querySelectorAll('[data-xf]').forEach((e, i) => {
      const id = e.getAttribute('data-xf'), p = P.find((x) => x.id === id);
      e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button');
      if (p && fixed) { e.setAttribute('data-xfk', 'bugs:' + id); D.tip(e, p.fix, 'Repaired'); }
      else if (p && found.indexOf(id) >= 0) { e.classList.add('xf-wrong2'); D.tip(e, p.why, p.name); }
      else e.setAttribute('aria-label', 'Part ' + (i + 1));
    });
  }
  function panel() {
    clear(side);
    if (fixed) {
      side.append(h('p', null, 'The same screen after the repair. Hover over each part and compare it with what you found.'),
        h('p', { class: 'small' }, 'Nothing here is new technology. Every repair is a word, a size, a colour or a list instead of an empty field.'));
      return;
    }
    side.append(h('div', { class: 'xf-count' }, h('div', { class: 'xf-num', 'data-no-i18n': '' }, found.length + ' / ' + P.length), h('div', null, 'problems found')), fb);
    if (found.length < P.length) side.append(h('div', { class: 'row tight' }, h('button', { type: 'button', class: 'btn', onclick: () => {
      const left = P.filter((x) => found.indexOf(x.id) < 0), x = left[hint++ % left.length];
      clear(fb).append(h('p', null, h('b', null, 'Hint')), h('p', null, x.hint));
    } }, 'Give me a hint')));
    else side.append(h('p', null, 'All eight! You have just done a heuristic evaluation. Do the same for your own wireframes.'));
    if (found.length) side.append(h('ol', { class: 'xf-found' }, found.map((id) => h('li', null, P.find((x) => x.id === id).name))));
  }
  function pickPart(g) {
    const id = g.getAttribute('data-xf'), p = P.find((x) => x.id === id);
    if (fixed || found.indexOf(id) >= 0) { DGTIP.show(g); return; }
    clear(fb);
    if (p) { found.push(id); fb.append(h('p', { class: 'xf-bad' }, h('b', null, p.name)), h('p', null, p.why)); draw(); panel(); } else fb.append(h('p', { class: 'xf-good' }, h('b', null, 'Nothing wrong here')), h('p', null, OK[id]));
  }
  pic.addEventListener('click', (e) => { const g = e.target.closest('[data-xf]'); if (g) pickPart(g); });
  pic.addEventListener('keydown', (e) => { const g = e.target.closest('[data-xf]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); pickPart(g); } });
  fb.append(h('p', null, 'You are the reviewer. Click everything that would annoy, confuse or mislead a patient.'));
  const sw = seg([{ v: 'bad', l: 'The broken screen' }, { v: 'ok', l: 'The repaired screen' }], 'bad', (v) => { DGTIP.hide(); fixed = v === 'ok'; draw(); panel(); });
  const box = demoBox('Eight problems are hidden on this screen', 'Find as many as you can before you look at the repaired version.', h('div', { class: 'row xf-bar' }, sw.el, h('button', { type: 'button', class: 'btn', onclick: () => { found.length = 0; hint = 0; clear(fb).append(h('p', null, 'You are the reviewer. Click everything that would annoy, confuse or mislead a patient.')); sw.set('bad'); } }, 'Start again')), h('div', { class: 'xf-grid xf-tall' }, pic, side));
  box.classList.add('xf'); root.append(box); draw(); panel();
};

/* ---------------------------------------------------------------- 4. switch a design principle off */
DEMOS['vd-switch'] = (root) => {
  const R = [
    { id: 'hier', l: 'Visual hierarchy', off: 'Everything has the same size and weight. How long do you need to find the time of the next visit?', tip: 'The next visit is the biggest text because it is what patients open the app for. The eye lands there first.' },
    { id: 'prox', l: 'Proximity', off: 'Each label now sits closer to the line above it. Which room is it: 204, or “Reference”?', tip: 'A label stands close to its value, and groups stand apart. Nobody needs lines or boxes to see what belongs together.' },
    { id: 'sim', l: 'Similarity', off: 'Three visits, three looks. Are they still the same kind of thing?', tip: 'The three earlier visits look the same, so they are read as one list. A different look would mean “this one is special”.' },
    { id: 'align', l: 'Alignment and grid', off: 'Every line starts somewhere else. Follow the left edge with your finger.', tip: 'Titles, labels and buttons start on the same left edge. The screen looks calm although it holds a lot.' },
    { id: 'type', l: 'Typography', off: 'Four typefaces and capital letters. Which line looks official, and which looks like an advert?', tip: 'One typeface in four sizes. The sizes carry the structure, so no decoration is needed.' },
    { id: 'col', l: 'Colour', off: 'Now everything is colourful, so nothing stands out. Which button books a visit?', tip: 'Almost everything is neutral; green is kept for the one thing to press. That is why it works.' }
  ];
  const on = {}; R.forEach((x) => { on[x.id] = true; });
  const T = (id) => R.find((x) => x.id === id);
  const part = (id, e) => { e.setAttribute('data-xf', id); e.setAttribute('data-xfk', 'vd:' + id); return D.tip(e, T(id).tip, T(id).l); };
  const row = (a, b) => h('div', { class: 'vd-row' }, h('span', null, a), h('b', null, b));
  const ph = h('div', { class: 'vd-phone', 'data-no-i18n': '' },
    part('align', h('div', { class: 'vd-h xf-h' }, 'My visits')),
    h('div', { class: 'vd-card' }, part('hier', h('div', { class: 'xf-h' }, h('div', { class: 'vd-tag' }, 'Next visit'), h('div', { class: 'vd-big' }, 'Sunday, 10:20'))),
      part('prox', h('div', { class: 'vd-rows xf-h' }, row('Doctor', 'Dr. Farhana Islam'), row('Room', '204, first floor'), row('Reference', 'CC-2291')))),
    part('type', h('div', { class: 'vd-sec xf-h' }, 'Earlier visits')),
    part('sim', h('div', { class: 'vd-list xf-h' }, [['Dr. Karim', '3 December'], ['Dr. Sultana', '18 November'], ['Dr. Karim', '2 October']].map(([a, b], i) => h('div', { class: 'vd-it i' + i }, h('b', null, a), h('span', null, b))))),
    part('col', h('div', { class: 'vd-btns xf-h' }, h('div', { class: 'vd-b1' }, 'Book a visit'), h('div', { class: 'vd-b2' }, 'Cancel visit'))));
  const note = h('div', { class: 'xf-fb vd-note', 'aria-live': 'polite' });
  const sws = R.map((x) => ({ x, t: tsw(x.l, true, (v) => { on[x.id] = !!v; paint(x); }) }));
  function paint(last) {
    R.forEach((x) => ph.classList.toggle('no-' + x.id, !on[x.id]));
    const off = R.filter((x) => !on[x.id]);
    clear(note);
    if (!off.length) note.append(h('p', null, 'All six principles are at work. Switch one off and look at the phone before you read on.'));
    else if (off.length === R.length) note.append(h('p', null, h('b', null, 'All six are off.')), h('p', null, 'The words are exactly the same as before. If you could repair only one principle, which one would help most? Try it.'));
    else { const x = last && !on[last.id] ? last : off[off.length - 1]; note.append(h('p', null, h('b', null, x.l)), h('p', null, x.off)); }
  }
  const all = (v) => { sws.forEach((w) => { w.t.set(v, true); on[w.x.id] = !!v; }); paint(); };
  const box = demoBox('Take a design principle away', 'The text on this phone never changes. Only the design does.',
    h('div', { class: 'row xf-bar' }, h('button', { type: 'button', class: 'btn', onclick: () => all(1) }, 'All on'), h('button', { type: 'button', class: 'btn', onclick: () => all(0) }, 'All off'), h('div', { class: 'xf-hint' }, h('div', null, 'Hover over a part of the phone to see which principle is at work there'))),
    h('div', { class: 'xf-grid vd-grid' }, h('div', { class: 'vd-stage' }, ph), h('div', { class: 'xf-side' }, h('div', { class: 'vd-sw' }, sws.map((w) => w.t.el)), note)));
  box.classList.add('xf'); root.append(box); paint();
  ph.addEventListener('click', (e) => { const g = e.target.closest('[data-xf]'); if (g) DGTIP.show(g); });
};

/* ---------------------------------------------------------------- 5. five laws on two phones */
DEMOS['laws-map'] = (root) => explorer(root, {
  id: 'laws', title: 'The same app, with and without the laws', sub: 'Both phones offer the same functions. Parts with the same law light up together.',
  draw() {
    const { r, s, path, btn, spot, badge } = XF, k = [];
    k.push(s(150, 13, '✓ follows the laws', 'dg-t dg-okt', 'middle'), s(450, 13, '✗ ignores them', 'dg-t dg-badt', 'middle'));
    [40, 340].forEach((x) => k.push(r(x, 26, 220, 386, 'dg-box', 18), s(x + 14, 48, 'CampusCare', 'dg-t')));
    k.push(spot('aes1', 48, 62, 204, 72, [r(54, 67, 192, 62, 'dg-wf', 6), s(64, 80, 'Next visit'), s(64, 98, 'Dr. Farhana Islam', 'dg-t2'), s(64, 116, 'Sunday 12 January, 10:20')]), badge(1, 250, 66));
    k.push(spot('hick1', 48, 142, 204, 92, ['Doctors', 'My visits', 'Reminders', 'More …'].map((t, i) => btn(54 + (i % 2) * 99, 148 + (i >> 1) * 42, 93, 36, t))), badge(2, 250, 146));
    k.push(spot('mill1', 48, 242, 204, 34, s(60, 259, 'Call  01712-345-678', 'dg-t2')), badge(3, 250, 246));
    k.push(spot('fitts1', 48, 284, 204, 60, btn(54, 290, 192, 48, 'Book a visit', true)), badge(4, 250, 288));
    k.push(spot('jak1', 48, 352, 204, 52, [path('M54 356 H246', 'dg-ln dg-thin'), [['⌂', 'Home', 84], ['⌕', 'Search', 150], ['☺', 'Profile', 216]].map(([a, b, x]) => [s(x, 370, a, 'dg-t', 'middle', 17), s(x, 391, b, 'dg-s', 'middle')])]), badge(5, 250, 356));
    k.push(spot('fitts2', 500, 34, 50, 26, s(525, 48, 'book', 'dg-s dg-u', 'middle')), badge(6, 503, 37));
    k.push(spot('aes2', 348, 66, 204, 72, [r(352, 74, 170, 56, 'dg-wf', 0), s(380, 84, 'next VISIT', 'dg-i'), s(356, 102, 'DR.FARHANA ISLAM', 'dg-t'), s(440, 121, '12/01 10:20', 'dg-m')]), badge(7, 550, 70));
    k.push(spot('hick2', 348, 146, 204, 124, ['Book', 'Edit', 'List', 'Find', 'Docs', 'Days', 'Info', 'News', 'Help', 'Rate', 'Quiz', 'Tips', 'Map', 'Chat', 'Log', 'Sync'].map((t, i) => [r(353 + (i % 4) * 49, 151 + (i >> 2) * 29, 46, 26, 'dg-wf', 3), s(376 + (i % 4) * 49, 164 + (i >> 2) * 29, t, 'dg-s', 'middle')])), badge(8, 550, 150));
    k.push(spot('mill2', 348, 278, 204, 34, s(360, 295, 'Call  8801712345678', 'dg-t2')), badge(9, 550, 282));
    k.push(spot('jak2', 348, 352, 204, 52, [path('M354 356 H546', 'dg-ln dg-thin'), ['◆', '▲', '✚', '◗'].map((a, i) => s(378 + i * 48, 378, a, 'dg-t', 'middle', 20))]), badge(10, 550, 356));
    return D.svg(600, 418, 'Two phones with the same functions: one follows five laws of UX, the other ignores them', k);
  },
  spots: [
    { id: 'aes1', name: 'Aesthetic–usability effect', text: 'A tidy card makes the whole app feel reliable, so people forgive small problems. Test anyway: beauty can hide them from you too.', link: ['aes2'] },
    { id: 'hick1', name: 'Hick’s law', text: 'Four choices, the rest behind “More”. Fewer choices at once means a faster decision.', link: ['hick2'] },
    { id: 'mill1', name: 'Miller’s law', text: 'The number is split into small groups, so it can be read aloud or typed without losing the place.', link: ['mill2'] },
    { id: 'fitts1', name: 'Fitts’s law', text: 'The most used button is large and close to the thumb. It can be hit while walking.', link: ['fitts2'] },
    { id: 'jak1', name: 'Jakob’s law', text: 'Home, Search and Profile look like they do in every other app, so nobody has to learn them.', link: ['jak1', 'jak2'] },
    { id: 'fitts2', name: 'Fitts’s law, ignored', text: 'A tiny word in the far corner: the thumb has a long way to go and a small target to hit.', link: ['fitts1'] },
    { id: 'aes2', name: 'Aesthetic effect, against you', text: 'Nothing lines up and the styles change. People start to doubt the data as well.', link: ['aes1'] },
    { id: 'hick2', name: 'Hick’s law, ignored', text: 'Sixteen equal buttons. Every visit to this screen begins with a search.', link: ['hick1'] },
    { id: 'mill2', name: 'Miller’s law, ignored', text: 'Thirteen digits in a row. Try to copy them without looking back.', link: ['mill1'] },
    { id: 'jak2', name: 'Jakob’s law, ignored', text: 'Unknown symbols without words. Which one takes you home?', link: ['jak1'] }
  ],
  quiz: [
    { q: 'A patient with a trembling hand wants to book. Which part of the good phone helps most?', a: 'fitts1', w: 'Fitts’s law: a big target close to the thumb is easier for everybody, and vital for some.' },
    { q: 'Which part of the bad phone makes a new user try every symbol?', a: 'jak2', w: 'Jakob’s law: people expect what they know from other apps. Unknown symbols need words.' },
    { q: 'You must read a number to a friend on the phone. Which part was made for this?', a: 'mill1', w: 'Miller’s law: small groups fit into working memory.' },
    { q: 'The manager wants twelve more buttons on the home screen. Show them the result.', a: 'hick2', w: 'Hick’s law: every extra choice slows down all the others.' },
    { q: 'Users say: “It looks careless, is my booking really safe?” Which part do they mean?', a: 'aes2', w: 'The aesthetic–usability effect works in both directions.' }
  ]
});

/* ---------------------------------------------------------------- 6. measure the laws on yourself */
DEMOS['law-lab'] = (root) => {
  const bar = (label, ms, max, cls) => h('div', { class: 'll-row' }, h('div', { class: 'll-lab' }, label), h('div', { class: 'll-track' }, h('div', { class: 'll-bar ' + cls, style: { width: Math.max(4, ms / max * 100) + '%' } })), h('div', { class: 'll-ms', 'data-no-i18n': '' }, Math.round(ms) + ' ms'));
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const result = (out, la, a, lb, b, text) => { const x = avg(a), y = avg(b), m = Math.max(x, y); clear(out).append(h('p', null, h('b', null, 'Your own average')), bar(la, x, m, 'good'), bar(lb, y, m, 'bad'), h('p', null, text), h('p', { class: 'small' }, 'Run it again with a friend, or with a finger instead of a mouse. Do both of you get the same pattern?')); };
  const shuffled = (n) => shuffle(range(n).map((i) => i % 2));
  function fitts(body) {
    const stage = h('div', { class: 'll-stage' }), out = h('div', { class: 'xf-fb', 'aria-live': 'polite' }), N = 8;
    let plan = shuffled(N), i = 0, t0 = 0, A = [], B = [];
    const start = h('button', { type: 'button', class: 'btn pri ll-start' }, 'Start'), count = h('div', { class: 'xf-num', 'data-no-i18n': '' }, '0 / ' + N);
    function arm() { clear(stage); start.textContent = i ? 'Next' : 'Start'; stage.append(start); count.textContent = i + ' / ' + N; }
    start.addEventListener('click', () => {
      const far = plan[i] === 1, W = stage.clientWidth, w = far ? 26 : 120, hh = far ? 26 : 76, x = far ? W - 26 - 16 : Math.min(W - 136, 180);
      clear(stage);
      const tg = h('button', { type: 'button', class: 'll-target' + (far ? ' small' : ''), 'aria-label': 'Target', style: { left: x + 'px', width: w + 'px', height: hh + 'px', top: 'calc(' + (far ? 22 : 50) + '% - ' + hh / 2 + 'px)' } });
      tg.addEventListener('click', () => { (far ? B : A).push(performance.now() - t0); i++; if (i < N) arm(); else { clear(stage).append(h('p', { class: 'll-end' }, 'Done. Your result is below.')); count.textContent = N + ' / ' + N; result(out, 'large and close', A, 'small and far', B, 'The farther and smaller the target, the longer the way. Now think of the most used button in your project: where is it, and how big?'); } });
      stage.append(tg); t0 = performance.now();
    });
    clear(out).append(h('p', null, 'Guess first: how much longer does the small, far target take you?'));
    body.append(h('p', { class: 'sub' }, 'Press Start, then hit the red target as fast as you can. Eight rounds.'), h('div', { class: 'll-top' }, count, h('button', { type: 'button', class: 'btn', onclick: () => { plan = shuffled(N); i = 0; A = []; B = []; clear(out).append(h('p', null, 'Guess first: how much longer does the small, far target take you?')); arm(); } }, 'Start again')), stage, out); arm();
  }
  function hick(body) {
    const WORDS = ['Balance', 'Blood test', 'Cancel', 'Contact', 'Doctors', 'Feedback', 'History', 'Language', 'Messages', 'Payments', 'Prescriptions', 'Profile', 'Reminders', 'Reports', 'Settings', 'Vaccines'];
    const stage = h('div', { class: 'll-stage' }), out = h('div', { class: 'xf-fb', 'aria-live': 'polite' }), N = 8;
    let plan = shuffled(N), i = 0, t0 = 0, A = [], B = [], word = '', last = '';
    const start = h('button', { type: 'button', class: 'btn pri' }, 'Show the menu'), count = h('div', { class: 'xf-num', 'data-no-i18n': '' }, '0 / ' + N);
    function arm() { do { word = pick(WORDS); } while (word === last); last = word; clear(stage).append(h('div', { class: 'll-ask' }, h('div', null, 'Find this word:'), h('div', { class: 'll-word', 'data-no-i18n': '' }, word), start)); count.textContent = i + ' / ' + N; }
    start.addEventListener('click', () => {
      const many = plan[i] === 1, set = shuffle([word].concat(shuffle(WORDS.filter((w) => w !== word)).slice(0, many ? 15 : 3)));
      clear(stage).append(h('div', { class: 'll-menu', 'data-no-i18n': '' }, set.map((w) => h('button', { type: 'button', class: 'btn', onclick: () => { if (w !== word) return; (many ? B : A).push(performance.now() - t0); i++; if (i < N) arm(); else { clear(stage).append(h('p', { class: 'll-end' }, 'Done. Your result is below.')); count.textContent = N + ' / ' + N; result(out, '4 choices', A, '16 choices', B, 'More choices, slower decision. In a long unsorted menu like this one the time grows even faster than Hick’s law says, because you also have to search.'); } } }, w))));
      t0 = performance.now();
    });
    clear(out).append(h('p', null, 'Guess first: are sixteen choices four times slower than four?'));
    body.append(h('p', { class: 'sub' }, 'Remember the word, show the menu and click the word. Eight rounds with 4 or 16 choices.'), h('div', { class: 'll-top' }, count, h('button', { type: 'button', class: 'btn', onclick: () => { plan = shuffled(N); i = 0; A = []; B = []; clear(out).append(h('p', null, 'Guess first: are sixteen choices four times slower than four?')); arm(); } }, 'Start again')), stage, out); arm();
  }
  const t = tabs([{ id: 'f', label: 'Fitts’s law: hit the target' }, { id: 'h', label: 'Hick’s law: find the word' }], 'f', (id, body) => (id === 'f' ? fitts : hick)(body));
  root.append(demoBox('You are the test person', null, t.el));
};

/* ---------------------------------------------------------------- 7. use it the way others do */
DEMOS['a11y-see'] = (root) => {
  let good = false, view = 'none';
  const ASK = {
    none: ['Your task: pick a free time for Sunday and continue.', 'Easy for you, here, today. Now change the view and do the same task again, in both versions.'],
    blur: ['Which words disappear first?', 'Small, pale text goes first. Dark text of 16 px or more with a contrast of at least 4.5 : 1 survives.'],
    cvd: ['Which times are free now?', 'With coloured dots only, free and taken look almost the same. Up to 1 man in 12 sees colours this way. A word or a symbol solves it.'],
    sun: ['You stand at a bus stop at noon. Can you find Continue?', 'Glare eats contrast. What is a little pale in the classroom is invisible outside.'],
    key: ['Your mouse is broken. How do you reach a time with the Tab key?', 'The numbers show the Tab order. In the poor version the times are only coloured boxes, not buttons: Tab skips them and nobody can book.'],
    sr: ['Close your eyes and let somebody read the list to you. Could you book?', 'A screen reader can only say what is written in the code: a label, a button name, an alternative text.']
  };
  const VIEWS = [['none', 'As designed'], ['blur', 'Low vision'], ['cvd', 'Red–green colour blindness'], ['sun', 'Bright sunlight'], ['key', 'Keyboard only'], ['sr', 'Screen reader']];
  const SAY = { poor: ['“button”', '“edit text, blank”', '“image”', '“image”', '“image”', '“Continue, button”'], good: ['“Close, button”', '“Mobile number, edit text”', '“10:00, free, button”', '“10:20, free, button”', '“10:40, taken, button, unavailable”', '“Continue, button”'] };
  const TIPS = {
    poor: { close: ['Operable: fails', 'The cross is 16 px wide and has no name. A thumb misses it and a screen reader says only “button”.'], label: ['Understandable: fails', 'The hint inside the field is the only label, and it vanishes as soon as you type.'], slots: ['Perceivable: fails', 'A red or a green dot is the only difference between taken and free.'], err: ['Understandable: fails', 'A red line appears, but nobody says what is wrong.'], go: ['Perceivable: fails', 'Pale grey on grey, about 1.6 : 1. It looks switched off.'] },
    good: { close: ['Operable', 'The target is 44 px and has the name Close.'], label: ['Understandable', 'The label stays above the field, before, while and after typing.'], slots: ['Perceivable and robust', 'The word says it, the colour only helps. Each time is a real button, so every tool can use it.'], err: ['Understandable', 'It says what to do, in words, next to the place where it has to be done.'], go: ['Perceivable and operable', 'White on dark green, 6.7 : 1, and large enough for a thumb.'] }
  };
  const stage = h('div', { class: 'ay-stage' }), side = h('div', { class: 'xf-side' });
  const defs = sv('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: { position: 'absolute' } }, sv('filter', { id: 'xf-cvd' }, sv('feColorMatrix', { type: 'matrix', values: '0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0' })));
  function phone() {
    const v = good ? 'good' : 'poor', part = (id, e) => { const t = TIPS[v][id]; e.classList.add('xf-h'); e.setAttribute('data-xf', id); e.setAttribute('data-xfk', 'ay:' + id); return D.tip(e, t[1], t[0]); };
    let k = 0; const K = (yes, e) => { if (view === 'key' && yes) { k++; e.classList.add('ay-k'); e.append(h('i', { class: 'ay-kn' }, String(k))); } return e; };
    const slot = (t, free) => K(good && free, h('div', { class: 'ay-slot ' + (free ? 'free' : 'taken') }, h('b', null, t), good ? h('span', null, free ? '✓ free' : '✕ taken') : h('span', { class: 'ay-dot' })));
    return h('div', { class: 'ay-phone ' + v, 'data-no-i18n': '', role: 'group', 'aria-label': good ? 'Accessible version of the screen' : 'Poor version of the screen' },
      h('div', { class: 'ay-top' }, h('div', { class: 'ay-t' }, 'Choose a time'), part('close', K(good, h('div', { class: 'ay-x' }, '✕')))),
      part('label', h('div', null, good ? h('div', { class: 'ay-l' }, 'Mobile number') : null, K(true, h('div', { class: 'ay-in' }, good ? '01712-345-678' : 'mobile')))),
      h('div', { class: 'ay-d' }, 'Sunday 12 January, Dr. Farhana Islam'),
      part('slots', h('div', { class: 'ay-slots' }, slot('10:00', true), slot('10:20', true), slot('10:40', false))),
      part('err', h('div', { class: 'ay-err' }, good ? '⚠ Choose a time to continue.' : '')),
      part('go', K(true, h('div', { class: 'ay-go' }, 'Continue'))));
  }
  function paint() {
    clear(stage).append(h('div', { class: 'ay-view v-' + view }, phone()));
    clear(side);
    const [q, w] = ASK[view], ans = h('div', { class: 'xf-fb' });
    side.append(h('p', { class: 'gq' }, q));
    if (view === 'sr') side.append(h('ol', { class: 'ay-say', 'data-no-i18n': '' }, SAY[good ? 'good' : 'poor'].map((t) => h('li', null, t))));
    side.append(h('button', { type: 'button', class: 'btn', onclick: (e) => { e.currentTarget.remove(); ans.append(h('p', null, w)); } }, 'Think first, then show the answer'), ans);
  }
  const ver = seg([{ v: 'poor', l: 'Poor version' }, { v: 'good', l: 'Accessible version' }], 'poor', (v) => { DGTIP.hide(); good = v === 'good'; paint(); });
  const vw = seg(VIEWS.map(([v, l]) => ({ v, l })), 'none', (v) => { DGTIP.hide(); view = v; paint(); });
  const box = demoBox('One screen, six ways to use it', 'The views are rough imitations, good enough to feel the difference. Hover over the phone to see which WCAG principle is at stake.', h('div', { class: 'row xf-bar' }, ver.el), h('div', { class: 'row xf-bar ay-views' }, vw.el), h('div', { class: 'xf-grid vd-grid' }, stage, side), defs);
  stage.addEventListener('click', (e) => { const g = e.target.closest('[data-xf]'); if (g) DGTIP.show(g); });
  box.classList.add('xf'); root.append(box); paint();
};

/* ---------------------------------------------------------------- 8. the ATM flow as a map */
DEMOS['flow-map'] = (root) => explorer(root, {
  id: 'flow', title: 'Every screen has a reason', sub: 'The screens of the ATM with the IDs of the inventory. Solid arrows are the normal path; dashed ones are used when a check fails.',
  draw() {
    const { r, s, path, spot, badge } = XF, k = [], W = 78;
    const scr = (n, id, x, y, name, kids, below) => k.push(spot(id, x - 8, below ? y - 6 : y - 28, W + 16, 140, [s(x + W / 2, below ? y + 120 : y - 14, name, 'dg-t2', 'middle'), r(x, y, W, 106, 'dg-box', 8), kids]), badge(n, x + 1, y + 1));
    const go = (pts, o) => k.push(L(pts, Object.assign({ end: 'arrow' }, o || {})));
    go([[92, 87], [126, 87]]); go([[204, 87], [238, 87]]); go([[316, 87], [350, 87]]); go([[428, 87], [506, 87]]);
    k.push(s(467, 74, 'Continue', 'dg-s', 'middle'));
    go([[258, 140], [258, 178], [236, 178], [236, 232]]);
    scr(1, 's01', 14, 34, 'S-01 Welcome', [r(33, 66, 40, 26, 'dg-wf', 3), path('M33 74 H73', 'dg-ln'), s(53, 112, 'Insert card', 'dg-s', 'middle', 11)]);
    scr(2, 's02', 126, 34, 'S-02 PIN', [[0, 1, 2, 3].map((i) => sv('circle', { cx: 144 + i * 14, cy: 60, r: 4, class: 'dg-solid' })), range(9).map((i) => r(144 + (i % 3) * 15, 76 + Math.floor(i / 3) * 17, 12, 13, 'dg-wf', 2))]);
    scr(3, 's03', 238, 34, 'S-03 Menu', ['Withdraw', 'Statement', 'Change PIN'].map((t, i) => [r(244, 44 + i * 30, 66, 24, 'dg-wf', 3), s(277, 56 + i * 30, t, 'dg-s', 'middle', 11)]));
    scr(4, 's04', 350, 34, 'S-04 Amount', [r(358, 50, 62, 22, 'dg-wf', 3), s(389, 61, '2,000', 'dg-t2', 'middle'), r(358, 108, 62, 22, 'xf-pri', 3), s(389, 119, 'Continue', 'dg-s dg-onfill', 'middle', 11)]);
    scr(5, 's06', 506, 34, 'S-06 Cash', [[0, 1, 2].map((i) => r(522 + i * 5, 62 + i * 8, 40, 20, 'dg-box dg-fill1', 2)), s(545, 120, 'Take cash', 'dg-s', 'middle', 11)]);
    scr(6, 's05', 350, 238, 'S-05 Error', [sv('circle', { cx: 389, cy: 264, r: 12, class: 'dg-errbox' }), s(389, 264, '!', 'dg-t dg-badt', 'middle'), s(389, 292, 'Insufficient', 'dg-s', 'middle', 11), s(389, 306, 'funds', 'dg-s', 'middle', 11), r(358, 318, 62, 20, 'xf-pri', 3), s(389, 328, 'Change', 'dg-s dg-onfill', 'middle', 11)], true);
    scr(7, 's07', 197, 238, 'S-07 Statement', [range(5).map((i) => r(205, 250 + i * 17, i === 4 ? 36 : 62, 8, 'dg-wf2', 2))], true);
    k.push(spot('retry', 112, 148, 106, 62, [L([[178, 148], [178, 176], [150, 176], [150, 150]], { end: 'arrow', dash: true, cls: 'dg-acc' }), s(165, 196, 'wrong PIN', 'dg-s dg-acct', 'middle')]), badge(8, 114, 150));
    k.push(spot('fail', 336, 152, 180, 74, [L([[404, 154], [404, 226]], { end: 'arrow', dash: true, cls: 'dg-acc' }), L([[374, 226], [374, 154]], { end: 'arrow', dash: true, cls: 'dg-acc' }), s(414, 182, 'not enough', 'dg-s dg-acct'), s(414, 198, 'money', 'dg-s dg-acct')]), badge(9, 338, 154));
    return D.svg(600, 386, 'Map of seven ATM screens with normal and error paths', k);
  },
  spots: [
    { id: 's01', name: 'S-01 Welcome', text: 'One action only: insert the card. It belongs to no use case alone; every flow starts here.' },
    { id: 's02', name: 'S-02 Enter PIN', text: 'Serves UC-01 Authenticate. NFR-SEC-1 lives here: the card is blocked after three wrong PINs.', link: ['retry'] },
    { id: 's03', name: 'S-03 Menu', text: 'One button for each primary use case. If a use case has no button here, customers cannot reach it.' },
    { id: 's04', name: 'S-04 Enter amount', text: 'Serves UC-02 Withdraw cash. It must show FR-3.1.1, multiples of 500, before the customer types.', link: ['fail'] },
    { id: 's06', name: 'S-06 Take cash', text: 'The goal of UC-02. FR-3.1.4 decides its wording: the account is debited only after the cash has been taken.' },
    { id: 's05', name: 'S-05 Insufficient funds', text: 'The alternative flow of UC-02 (FR-3.1.2). It shows the available balance and leads back to the amount.', link: ['fail'] },
    { id: 's07', name: 'S-07 Mini statement', text: 'Serves UC-04 (FR-5.1). The data comes from the Account and Transaction classes.' },
    { id: 'retry', name: 'A loop, not a screen', text: 'A wrong PIN does not need a new screen. The same one shows a message and how many tries are left.', link: ['s02'] },
    { id: 'fail', name: 'The error path', text: 'Out to the message and back to the amount, without entering the PIN again. Teams often forget the way back.', link: ['s04', 's05'] }
  ],
  quiz: [
    { q: 'Which screen exists only because something can go wrong?', a: 's05', w: 'S-05 comes from the alternative flow. Read your use case descriptions: every alternative flow needs a screen or a message.' },
    { q: 'The SRS says: block the card after three wrong PINs. Where does this requirement land?', a: ['s02', 'retry'], w: 'On S-02, in the loop. The screen has to say how many tries are left.' },
    { q: 'You add a new use case, “Transfer money”. Which existing screen must change first?', a: 's03', w: 'The menu: without a button, nobody can start the new flow.' },
    { q: 'Where must the rule “multiples of 500” be visible?', a: 's04', w: 'On S-04, before typing. That is FR-3.1.1 and also heuristic 5, error prevention.' },
    { q: 'A customer asked for too much. Which part makes sure they need not start again?', a: 'fail', w: 'The arrow back from S-05 to S-04. An error without a way back is a dead end.' }
  ]
});

/* ---------------------------------------------------------------- 9. what Figma sees in a screen */
DEMOS['figma-parts'] = (root) => explorer(root, {
  id: 'figma', title: 'A screen seen with Figma’s eyes', sub: 'You see one screen. Figma sees frames, stacks, copies and connections. Open each part, then look at the copies that light up with it.',
  draw() {
    const { r, s, path, btn, spot, badge } = XF, k = [r(2, 2, 596, 416, 'dg-fill3', 10)];
    k.push(spot('frame', 12, 10, 236, 400, [s(22, 22, '# S-04 Enter amount', 'dg-s dg-acct'), r(20, 34, 220, 372, 'dg-box', 4)]));
    k.push(spot('grid', 26, 264, 208, 72, [0, 1, 2, 3].map((i) => r(36 + i * 49, 268, 41, 64, 'xf-col', 0))));
    k.push(spot('text', 28, 42, 204, 30, s(36, 58, 'Enter amount', 'dg-t', 'start', 18)));
    k.push(spot('auto', 28, 80, 204, 176, [sv('rect', { x: 32, y: 84, width: 196, height: 168, class: 'dg-ln dg-acc dg-dash' }), [134, 188].map((y) => r(48, y, 164, 14, 'xf-gap', 0))]));
    k.push(spot('inst', 48, 96, 164, 36, btn(48, 96, 164, 36, '◇  500 Tk')));
    k.push(spot('inst', 48, 150, 164, 36, btn(48, 150, 164, 36, '◇  2,000 Tk')));
    k.push(spot('inst', 48, 204, 164, 36, btn(48, 204, 164, 36, '◇  5,000 Tk')));
    k.push(btn(36, 350, 190, 44, '◇  Continue', true));
    k.push(spot('proto', 222, 338, 122, 68, [path('M230 372 C280 372 280 372 330 372', 'dg-ln xf-noodle'), sv('circle', { cx: 230, cy: 372, r: 6, class: 'xf-knob' }), sv('path', { d: 'M330 366 L342 372 L330 378 Z', class: 'xf-nhead' })]));
    k.push(r(346, 330, 88, 80, 'dg-box', 4), s(390, 362, 'S-06', 'dg-t2', 'middle'), s(390, 380, 'Take cash', 'dg-s', 'middle'));
    k.push(sv('rect', { x: 268, y: 34, width: 318, height: 122, rx: 4, class: 'dg-ln dg-acc dg-dash' }), s(270, 22, '❖ Button, property Type =', 'dg-t2 dg-acct'));
    k.push(spot('main', 276, 42, 150, 108, [btn(282, 76, 138, 40, 'Secondary')]));
    k.push(spot('variant', 434, 42, 146, 108, [btn(440, 48, 134, 40, 'Primary', true), r(440, 102, 134, 40, 'dg-wf2', 6), s(507, 122, 'Disabled', 'dg-s', 'middle')]));
    k.push(spot('vars', 264, 168, 186, 134, [r(270, 174, 174, 122, 'dg-box', 6), s(282, 192, 'Variables', 'dg-t2'), [['primary', 'xf-pri'], ['error', 'dg-press']].map(([t, c], i) => [r(282, 206 + i * 26, 18, 18, c, 3), s(310, 215 + i * 26, 'color/' + t)]), s(282, 270, '↔', 'dg-t2'), s(310, 270, 'space/m = 16')]));
    k.push(spot('comment', 458, 168, 128, 84, [sv('path', { d: 'M464 182 q0 -8 8 -8 h100 q8 0 8 8 v48 q0 8 -8 8 h-86 l-14 12 v-12 q-8 0 -8 -8 Z', class: 'dg-box dg-fill2' }), s(474, 192, 'Arif', 'dg-t2'), s(474, 210, 'Is 500 enough'), s(474, 226, 'for a minimum?')]));
    [['1', 16, 12], ['2', 230, 268], ['3', 230, 46], ['4', 230, 84], ['5', 50, 97], ['6', 280, 46], ['7', 438, 46], ['8', 268, 172], ['9', 462, 172], ['10', 226, 342]].forEach((b) => k.push(badge(b[0], b[1], b[2])));
    return D.svg(600, 420, 'A Figma canvas: a frame with its grid, text, auto layout stack and instances, a component set, variables, a comment and a connection', k);
  },
  spots: [
    { id: 'frame', name: 'Frame', text: 'The container of one screen, with a fixed device size. Name it with the ID from your inventory.' },
    { id: 'grid', name: 'Layout grid', text: 'Four columns that only you see. Everything snaps to them, so all screens share the same edges.' },
    { id: 'text', name: 'Text style', text: 'The title uses a saved style, not a size typed by hand. Change the style once and every title follows.' },
    { id: 'auto', name: 'Auto layout', text: 'The dashed stack keeps the gap between its children. Add a fourth amount and everything below makes room.', link: ['inst'] },
    { id: 'inst', name: 'Instances', text: 'The diamond marks a copy of the main component. You change its label, never its shape.', link: ['main'] },
    { id: 'main', name: 'Main component', text: 'The original button. Make its corners rounder here and every instance in the file changes.', link: ['inst'] },
    { id: 'variant', name: 'Variants', text: 'The same button in other states: primary and disabled. You switch between them in the right sidebar instead of drawing again.' },
    { id: 'vars', name: 'Variables', text: 'Names for values. Screens use color/primary, so a new brand colour is one change, not two hundred.' },
    { id: 'comment', name: 'Comment', text: 'A question pinned to the place it is about. Nobody has to move your layers to talk about them.' },
    { id: 'proto', name: 'Connection', text: 'Drawn in the Prototype tab: from a button to the next frame. Press Play and the button works.' }
  ],
  quiz: [
    { q: 'All buttons should get rounder corners. Where do you make the change, once?', a: 'main', w: 'On the main component. Its instances follow.' },
    { q: 'You add a fourth amount and the stack grows by itself. Which part does that?', a: 'auto', w: 'Auto layout places the children and keeps the gaps.' },
    { q: 'The university picks a new green. Which part saves you from editing every screen?', a: 'vars', w: 'A variable: change color/primary in one place.' },
    { q: 'Arif has a question about the amounts but must not touch your layers. What should Arif use?', a: 'comment', w: 'A comment. The author answers it, repairs the design and resolves it.' },
    { q: 'Play mode: a tap on Continue does nothing. Which part is missing?', a: 'proto', w: 'The connection from the button to the next frame.' },
    { q: 'On one screen the title is 2 px bigger than on the others. What was not used?', a: 'text', w: 'A text style. Sizes typed by hand drift apart.' }
  ]
});

/* ---------------------------------------------------------------- 10. play a prototype, then see how it is wired */
DEMOS['proto-play'] = (root) => {
  function play(body) {
    let scr = 'amount', over = false, timer = 0; const log = [];
    const ph = h('div', { class: 'pp-phone', 'data-no-i18n': '' }), out = h('div', { class: 'xf-side' });
    const act = (trigger, action) => { log.unshift([trigger, action]); if (log.length > 5) log.pop(); paint(); };
    const b = (t, pri, fn) => h('button', { type: 'button', class: 'pp-b' + (pri ? ' pri' : ''), onclick: fn }, t);
    const home = () => { clearTimeout(timer); scr = 'amount'; over = false; };
    function paint() {
      clear(ph);
      if (scr === 'amount') ph.append(h('div', { class: 'pp-t' }, 'How much cash?'), h('div', { class: 'pp-s' }, 'Available: 12,500 Tk'), b('2,000 Tk', false, () => { scr = 'cash'; act('On tap', 'Navigate to S-06'); timer = setTimeout(() => { if (scr === 'cash' && ph.isConnected) { home(); act('After delay 5 s', 'Navigate to S-04'); } }, 5000); }), b('20,000 Tk', false, () => { over = true; act('On tap', 'Open overlay E-01'); }));
      else ph.append(h('div', { class: 'pp-t' }, 'Take your cash'), h('div', { class: 'pp-cash', 'aria-hidden': 'true' }, '▤ ▤ ▤ ▤'), h('div', { class: 'pp-s' }, '2,000 Tk'), b('Done', true, () => { home(); act('On tap', 'Navigate to S-04'); }));
      if (over) ph.append(h('div', { class: 'pp-dim' }, h('div', { class: 'pp-over', role: 'alertdialog', 'aria-label': 'Message' }, h('div', { class: 'pp-t' }, 'Only 12,500 Tk available'), h('div', { class: 'pp-s' }, 'Choose a smaller amount.'), b('Try again', true, () => { over = false; act('On tap', 'Close overlay'); }))));
      clear(out).append(h('p', { class: 'gq' }, 'Tap through the phone. What did Figma just do?'),
        log.length ? h('ol', { class: 'pp-log', 'data-no-i18n': '' }, log.map(([t, a], i) => h('li', { class: i ? '' : 'on' }, h('span', null, t), ' → ', h('b', null, a)))) : h('p', { class: 'small muted' }, 'Each tap will be listed here as trigger and action.'),
        h('p', null, 'Try to make every one of the five interactions happen. One of them needs no tap at all.'));
    }
    body.append(h('div', { class: 'xf-grid vd-grid' }, h('div', { class: 'vd-stage' }, ph), out)); paint();
  }
  const wires = (body) => explorer(body, {
    id: 'wires', title: 'The same prototype in Figma’s Prototype tab', sub: 'Every blue line is one interaction: a trigger, an action and where it leads.',
    draw() {
      const { r, s, path, btn, spot, badge } = XF, k = [];
      const n = (d, hx, hy, dir) => [path(d, 'dg-ln xf-noodle'), sv('path', { d: dir === 'up' ? `M${hx - 6} ${hy} L${hx} ${hy - 12} L${hx + 6} ${hy} Z` : dir === 'l' ? `M${hx} ${hy - 6} L${hx - 12} ${hy} L${hx} ${hy + 6} Z` : `M${hx} ${hy - 6} L${hx + 12} ${hy} L${hx} ${hy + 6} Z`, class: 'xf-nhead' })];
      k.push(spot('start', 14, 8, 168, 32, [r(20, 12, 156, 24, 'xf-pri', 4), s(98, 24, '▶ UC-02 Withdraw', 'dg-t2 dg-onfill', 'middle')]));
      k.push(r(20, 48, 156, 250, 'dg-box', 8), s(98, 72, 'How much cash?', 'dg-t', 'middle'), btn(32, 92, 132, 38, '2,000 Tk'), btn(32, 146, 132, 38, '20,000 Tk'), s(98, 284, 'S-04', 'dg-s', 'middle'));
      k.push(r(424, 48, 156, 250, 'dg-box', 8), s(502, 72, 'Take your cash', 'dg-t', 'middle'), r(462, 100, 80, 40, 'dg-wf2', 3), btn(436, 210, 132, 38, 'Done', true), s(502, 284, 'S-06', 'dg-s', 'middle'));
      k.push(spot('nav', 168, 88, 252, 44, [n('M168 111 H406', 406, 111), s(290, 101, 'On tap → Navigate to', 'dg-s', 'middle')]));
      k.push(spot('open', 168, 140, 230, 46, [n('M168 165 H300 V196', 300, 208, 'down').slice(0, 1), sv('path', { d: 'M294 196 L300 208 L306 196 Z', class: 'xf-nhead' }), s(312, 160, 'On tap → Open', 'dg-s'), s(312, 176, 'overlay', 'dg-s')]));
      k.push(spot('over', 218, 204, 168, 104, [r(224, 210, 156, 92, 'dg-box dg-fill2', 8), s(302, 228, 'Only 12,500 Tk', 'dg-t2', 'middle')]));
      k.push(btn(236, 246, 132, 32, 'Try again', true), s(302, 291, 'E-01', 'dg-s', 'middle'));
      k.push(spot('close', 178, 242, 60, 54, [n('M236 262 H194', 194, 262, 'l'), s(207, 284, 'Close', 'dg-s', 'middle')]));
      k.push(spot('delay', 88, 300, 424, 58, [n('M502 300 V334 H98 V314', 98, 314, 'up'), s(300, 348, 'After delay 5 s → Navigate to', 'dg-s', 'middle')]));
      [['1', 18, 12], ['2', 180, 90], ['3', 180, 142], ['4', 222, 208], ['5', 182, 244], ['6', 92, 304]].forEach((b) => k.push(badge(b[0], b[1], b[2])));
      return D.svg(600, 366, 'Two frames and an overlay joined by four interactions', k);
    },
    spots: [
      { id: 'start', name: 'Flow starting point', text: 'Play begins here. Make one for each use case, so a test person starts in the right place.' },
      { id: 'nav', name: 'On tap → Navigate to', text: 'The usual connection: one frame is replaced by another. Use it for every step forward.' },
      { id: 'open', name: 'On tap → Open overlay', text: 'A small frame opens on top, and the screen below stays visible. Right for messages, menus and questions.', link: ['over'] },
      { id: 'over', name: 'The overlay frame', text: 'An ordinary small frame, drawn once. The dark background behind it is a setting of the interaction.' },
      { id: 'close', name: 'On tap → Close overlay', text: 'Takes the message away. The amount screen is still there, so the customer simply goes on.', link: ['over'] },
      { id: 'delay', name: 'After delay → Navigate to', text: 'No tap at all: after five seconds the frame changes by itself. Good for “please wait” and for finished screens.' }
    ],
    quiz: [
      { q: 'The error message should disappear and leave everything as it was. Which interaction?', a: 'close', w: 'Close overlay. With Navigate to, you would need a second copy of the amount screen.' },
      { q: 'A test person presses Play and lands on the wrong screen. What did you forget?', a: 'start', w: 'The flow starting point. Without it, Play begins at whatever frame comes first.' },
      { q: 'You need a “Please wait…” screen that goes on by itself. Which interaction do you copy?', a: 'delay', w: 'After delay: the trigger is time, not a tap.' },
      { q: 'A menu should slide over the screen without hiding it. Which interaction?', a: 'open', w: 'Open overlay. The screen below stays where it is.' }
    ]
  });
  const t = tabs([{ id: 'p', label: '1. Play it' }, { id: 'w', label: '2. See how it is wired' }], 'p', (id, body) => (id === 'p' ? play : wires)(body));
  const box = h('div', { class: 'demo xf pp' }, t.el); root.append(box);
};

/* ---------------------------------------------------------------- 11. inside a usability test */
DEMOS['test-room'] = (root) => {
  const room = (body) => explorer(body, {
    id: 'room', title: 'One session, about 20 minutes', sub: 'You need no laboratory: a table, a phone and two people from your team.',
    draw() {
      const { r, s, path, spot, badge } = XF, k = [];
      const say = (x, y, w, t) => [sv('path', { d: `M${x} ${y} h${w} v30 h${-w / 2 + 8} l-8 12 l-8 -12 h${-w / 2 + 8} Z`, class: 'dg-box dg-fill3' }), s(x + w / 2, y + 15, t, 'dg-s dg-i', 'middle')];
      k.push(r(20, 270, 560, 14, 'dg-wf2', 3), path('M50 284 V322 M550 284 V322', 'dg-ln'));
      k.push(spot('user', 96, 44, 160, 166, [say(102, 50, 148, 'Hmm, where is Sunday?'), D.actor(176, 102, 'Patient')]));
      k.push(spot('fac', 264, 44, 160, 166, [say(270, 50, 148, 'What would you do?'), D.actor(344, 102, 'Facilitator')]));
      k.push(spot('note', 446, 84, 130, 178, [D.actor(510, 102, 'Note-taker'), r(474, 206, 72, 46, 'dg-box', 4), range(4).map((i) => r(482, 214 + i * 9, i === 3 ? 30 : 54, 4, 'dg-wf2', 1))]));
      k.push(spot('task', 24, 196, 96, 70, [r(30, 202, 84, 58, 'dg-box dg-fill2', 3), s(72, 217, 'Task 1', 'dg-t2', 'middle'), s(72, 233, 'See a doctor', 'dg-s', 'middle', 11), s(72, 247, 'on Sunday.', 'dg-s', 'middle', 11)]));
      k.push(spot('proto', 144, 214, 64, 54, [r(160, 216, 32, 50, 'dg-box', 5), r(165, 223, 22, 6, 'dg-wf2', 1), r(165, 232, 22, 10, 'dg-wf', 1), r(165, 252, 22, 8, 'xf-pri', 1)]));
      k.push(spot('time', 300, 218, 88, 50, [sv('circle', { cx: 322, cy: 243, r: 18, class: 'dg-box' }), path('M322 243 V231 M322 243 L331 247', 'dg-ln dg-strong'), s(346, 243, '01:42', 'dg-m')]));
      k.push(spot('rec', 20, 10, 150, 30, [sv('circle', { cx: 36, cy: 25, r: 6, class: 'dg-press' }), s(50, 25, 'REC · consent signed', 'dg-s')]));
      [['1', 100, 92], ['2', 28, 200], ['3', 148, 218], ['4', 268, 92], ['5', 450, 88], ['6', 304, 222], ['7', 166, 14]].forEach((b) => k.push(badge(b[0], b[1], b[2])));
      return D.svg(600, 328, 'A usability test: patient, facilitator and note-taker at a table with a phone, a task card and a timer', k);
    },
    spots: [
      { id: 'user', name: 'The test person', text: 'A real patient, not somebody from your team. Say at the start: “We are testing the design, not you.”' },
      { id: 'task', name: 'The task card', text: 'It gives a goal, never the steps: “See a doctor on Sunday”. If it names a button, it gives the answer away.' },
      { id: 'proto', name: 'The prototype', text: 'Your Figma prototype on a real phone. It need not be pretty; it has to react to taps.' },
      { id: 'fac', name: 'The facilitator', text: 'Reads the task and then keeps quiet. “Is it this button?” gets the answer “What would you do if I were not here?”' },
      { id: 'note', name: 'The note-taker', text: 'Writes what the person does and says, with time and screen: “00:42, S-03, taps the logo, expects the menu”. No opinions.' },
      { id: 'time', name: 'The timer', text: 'From the end of the task text to the goal. Time on task and success rate are the numbers for your report.' },
      { id: 'rec', name: 'Recording and consent', text: 'Ask for permission first. Screen and voice are enough; delete the recording when the report is finished.' }
    ],
    quiz: [
      { q: 'The test person asks: “Is it the green one?” Who must not say yes?', a: 'fac', w: 'The facilitator. One helpful word, and you no longer know whether the design works.' },
      { q: '“Press Book, then choose 10:20.” Which part of the session is badly written?', a: 'task', w: 'The task card. It lists steps instead of a goal, so it tests reading, not the design.' },
      { q: '“She is not good with phones.” Who wrote down an opinion instead of a fact?', a: 'note', w: 'The note-taker. A fact would be: “01:10, S-04, taps the date four times, nothing happens”.' },
      { q: 'What must be settled before anything is recorded?', a: 'rec', w: 'Consent. People may also stop at any time without giving a reason.' }
    ]
  });
  const users = (body) => {
    const P = 20, found = (n) => 1 - Math.pow(1 - 0.31, n); let n = 1;
    const pic = h('div', { class: 'fig-box xf-pic xf-in' }), big = h('div', { class: 'xf-num big', 'data-no-i18n': '' }), dots = h('div', { class: 'tr-dots', 'aria-hidden': 'true', 'data-no-i18n': '' }), note = h('div', { class: 'xf-fb', 'aria-live': 'polite' }), num = h('div', { class: 'xf-num', 'data-no-i18n': '' });
    const sl = h('input', { type: 'range', min: 1, max: 15, value: 1, 'aria-label': 'Number of test persons', oninput: (e) => { n = +e.target.value; paint(); } });
    const X = (i) => 60 + i * 34, Yp = (p) => 300 - p * 260;
    function paint() {
      const { s, path } = XF, k = [path('M60 40 V300 H585', 'dg-ln')];
      [0, .25, .5, .75, 1].forEach((p) => k.push(p ? path(`M60 ${Yp(p)} H585`, 'dg-ln dg-thin dg-dash') : null, s(52, Yp(p), p * 100 + '%', 'dg-s', 'end')));
      k.push(path('M' + range(16).map((i) => X(i) + ' ' + Yp(found(i)).toFixed(1)).join(' L'), 'dg-ln xf-curve'));
      range(15).forEach((i) => { const m = i + 1; k.push(sv('circle', { cx: X(m), cy: Yp(found(m)), r: m === n ? 9 : 5, class: m === n ? 'dg-press' : 'xf-pri' }), s(X(m), 317, String(m), m === n ? 'dg-t' : 'dg-s', 'middle')); });
      k.push(s(322, 340, 'number of test persons', 'dg-s', 'middle'), s(X(n) + (n > 11 ? -16 : 16), Yp(found(n)) + (n > 11 ? 24 : 20), Math.round(found(n) * 100) + '%', 'dg-t', n > 11 ? 'end' : 'start', 18));
      clear(pic).append(D.svg(600, 350, 'Share of usability problems found, by number of test persons', k.filter(Boolean)));
      const f = Math.round(found(n) * P); big.textContent = f + ' / ' + P; num.textContent = String(n); sl.value = n;
      clear(dots).append(...range(P).map((i) => h('i', { class: i < f ? 'on' : '' }, i < f ? '✓' : '·')));
      clear(note).append(h('p', null, n < 3 ? 'One person finds a third of the problems. Why is that already worth an afternoon?' : n < 5 ? 'Each new person repeats a lot of what the others showed you.' : n === 5 ? 'The usual choice: about 84 of 100 problems for five sessions. Stop here, repair and test again.' : n < 10 ? 'You work more and learn less. What else could you do with these hours?' : 'Three rounds with five people beat one round with fifteen: rounds two and three test your repairs.'));
    }
    body.append(h('div', { class: 'demo xf' }, h('h3', null, 'How many people do you need?'), h('p', { class: 'sub' }, 'A design with 20 hidden problems. Move the slider, but first guess: how many people find 16 of them?'),
      h('div', { class: 'xf-grid' }, pic, h('div', { class: 'xf-side' }, h('label', { class: 'fld' }, 'Test persons', h('span', { class: 'row tight' }, sl, num)), h('div', { class: 'xf-count' }, big, h('div', null, 'problems found')), dots, note,
        h('p', { class: 'small muted' }, 'Model by Nielsen and Landauer: each person finds 31% of the problems on average. Your project may differ.'))))); paint();
  };
  const t = tabs([{ id: 'r', label: 'The session' }, { id: 'u', label: 'How many people?' }], 'r', (id, body) => (id === 'r' ? room : users)(body));
  root.append(h('div', { class: 'demo xf pp' }, t.el));
};

/* ---------------------------------------------------------------- figures that were already in the chapter:
   their parts get pop-ups too. TIPIN[figure id] = [[index of the child of the <svg>, or a [from, to] range], name, text] */
const TIPIN = {
  'ux-process': { by: 'g.dg-node', list: [
    ['Research users', 'Watch and ask five patients. You bring back notes, quotes and personas, not ideas.'],
    ['Define the problem', 'One sentence from the notes: “Patients need to know their turn without standing in the queue.”'],
    ['Sketch and wireframe', 'Many cheap ideas on paper, then grey boxes for the best one. Throwing away is allowed here.'],
    ['Prototype', 'Link the wireframes in Figma until a person can do the task from start to end.'],
    ['Test with users', 'Give a task, watch, keep quiet. What you see decides what you change next.']] },
  'fidelity': { areas: [[10, 2, 170, 288], [196, 2, 170, 288], [382, 2, 170, 288], [568, 2, 190, 288]], list: [
    ['Sketch', 'For yourself and your team. Draw six versions in half an hour and keep one.'],
    ['Wireframe', 'For questions like “Is everything here? Is the order right?” No colours, so nobody discusses colours.'],
    ['Mockup', 'For questions like “Is it readable? Does it fit our style?” Every change now costs more.'],
    ['Prototype', 'For the question “Can people do it alone?” The only one of the four you can test with a task.']] },
  'cc-signin': { areas: [[78, 130, 194, 64], [78, 196, 194, 64], [78, 272, 194, 80], [338, 196, 194, 98], [338, 300, 194, 78]], list: [
    ['A label that stays', 'It stands above the field, so it is still there after typing. The ID is remembered by every student.'],
    ['The gap of 16', 'Label and field are close, the next pair is 16 px away. That is proximity, made with auto layout.'],
    ['One main button', '48 px high and as wide as the fields. The link below it is quieter on purpose.'],
    ['The error state', 'A red border, a symbol and a sentence: three signs, so nobody depends on the colour alone.'],
    ['Nothing is lost', 'The ID is still filled in after the error. Only the password has to be typed again.']] }
};
Object.keys(TIPIN).forEach((id) => {
  const make = FIGS[id], t = TIPIN[id]; if (!make) return;
  FIGS[id] = () => {
    const g = make();
    if (t.by) g.querySelectorAll(t.by).forEach((e, i) => { if (t.list[i]) { e.setAttribute('data-xfk', 'fig:' + id); D.tip(e, t.list[i][1], t.list[i][0]); } });
    else tipAreas(g, t.areas.map((a, i) => a.concat(t.list[i])));
    return g;
  };
});
