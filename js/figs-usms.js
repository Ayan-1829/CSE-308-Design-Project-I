/* ===================== figs-usms.js : more wireframes and layouts for the USMS example =====================
   Loaded only by example-wireframes.html, after figs.js (uses USMS_WF, tipAreas, D, TX, L, sv, FIGS).
   Phones are 210 x 390 at x = 20, 300, 580 in an 810-unit drawing, so one unit is about one pixel in the document.
   All figures agree with the SRS: BR-01 (21 credits), BR-05 (grades), FR-18 (2,500 Tk a credit + 6,000 Tk). */
const USMS_RED = (k, x, y, w, t) => k.push(sv('rect', { x, y, width: w, height: 36, rx: 8, class: 'dg-errbox' }), TX(x + w / 2, y + 18, t, 'dg-t2 dg-badt'));
const USMS_GO = (k, x1, x2, y, t) => k.push(L([[x1, y], [x2, y]], { end: 'arrow', cls: 'dg-acc' }), TX((x1 + x2) / 2, y - 14, t, 'dg-s dg-acct'));
const USMS_LINE = (k, d) => k.push(sv('path', { d, class: 'dg-ln dg-thin' }));
const USMS_OK = (k, x, y, t) => { const e = TX(x, y, t || '✓', 'dg-t dg-onfill'); e.style.fontSize = '24px'; k.push(sv('circle', { cx: x, cy: y, r: 30, class: 'dg-mk' }), e); };
/* a desktop window with the administrator's side menu; returns drawing helpers */
const USMS_DESK = (who, active, hh) => {
  const k = [], txt = (x, y, t, c, a) => k.push(TX(x, y, t, c || 'dg-s', a || 'start'));
  const r = (x, y, w, h2, cls, rx) => k.push(sv('rect', { x, y, width: w, height: h2, rx: rx == null ? 6 : rx, class: cls || 'dg-wf' }));
  const btn = (x, y, w, t, pri) => { r(x, y, w, 34, pri ? 'dg-mk' : 'dg-wf', 8); txt(x + w / 2, y + 17, t, 'dg-t2' + (pri ? ' dg-onfill' : ''), 'middle'); };
  r(10, 10, 880, hh - 20, 'dg-box', 10); r(10, 10, 880, 34, 'dg-wf2', 10);
  [30, 48, 66].forEach((x) => k.push(sv('circle', { cx: x, cy: 27, r: 5, class: 'dg-wf' })));
  txt(90, 27, 'USMS · Registrar office', 'dg-t2'); txt(846, 27, who + '  ·  Log out', 'dg-s', 'end');
  USMS_LINE(k, `M170 44 V${hh - 10}`);
  ['Students', 'Course offerings', 'Publish results', 'Fees and dates'].forEach((t, i) => { if (t === active) r(18, 60 + i * 40, 144, 32, 'dg-box dg-fill1', 5); txt(30, 76 + i * 40, t, t === active ? 'dg-t2' : 'dg-s'); });
  return { k, txt, r, btn };
};

/* ---------------------------------------------------------------- page layouts */
FIGS['usms-layouts'] = () => {
  const k = [], txt = (x, y, t, c, a) => k.push(TX(x, y, t, c || 'dg-s', a || 'start'));
  const r = (x, y, w, hh, cls, rx) => k.push(sv('rect', { x, y, width: w, height: hh, rx: rx == null ? 5 : rx, class: cls || 'dg-wf' }));
  const block = (x, y, w, hh, n, t) => { r(x, y, w, hh, n === 'A' ? 'dg-box dg-fill1' : 'dg-wf'); txt(x + 9, y + 15, n, 'dg-t2 dg-acct'); if (t) txt(x + 24, y + 15, t, 'dg-t2'); };
  txt(205, 14, 'Desktop, 1280 px', 'dg-t', 'middle'); r(10, 30, 390, 290, 'dg-box', 8); r(10, 30, 390, 22, 'dg-wf2', 8);
  USMS_LINE(k, 'M96 52 V320'); ['Home', 'Register', 'Courses', 'Results', 'Fees'].forEach((t, i) => txt(22, 72 + i * 28, t, i ? 'dg-s' : 'dg-t2'));
  block(106, 62, 138, 116, 'A', 'Next class'); block(252, 62, 138, 54, 'B', 'Credits'); block(252, 124, 138, 54, 'C', 'Fee due'); block(106, 186, 284, 124, 'D', 'Week timetable');
  [0, 1, 2, 3, 4].forEach((i) => r(118 + i * 53, 212, 46, 86, 'dg-box', 2)); [[0, 226], [1, 250], [2, 226], [3, 262]].forEach(([i, y]) => r(121 + i * 53, y, 40, 18, 'dg-mk', 2));
  txt(520, 14, 'Tablet, 768 px', 'dg-t', 'middle'); r(420, 30, 200, 290, 'dg-box', 12); USMS_LINE(k, 'M452 30 V320');
  ['⌂', '+', '▤', '✓', '৳'].forEach((t, i) => txt(436, 56 + i * 30, t, i ? 'dg-s' : 'dg-t2', 'middle'));
  block(460, 42, 152, 66, 'A', 'Next class'); block(460, 116, 72, 54, 'B', 'Credits'); block(540, 116, 72, 54, 'C', 'Fee'); block(460, 178, 152, 132, 'D', 'Today + next day'); r(472, 204, 60, 94, 'dg-box', 2); r(540, 204, 60, 94, 'dg-box', 2); r(475, 216, 54, 18, 'dg-mk', 2); r(543, 246, 54, 18, 'dg-mk', 2);
  txt(720, 14, 'Phone, 360 px', 'dg-t', 'middle'); r(650, 30, 140, 290, 'dg-box', 16);
  block(660, 44, 120, 66, 'A', 'Next class'); block(660, 116, 120, 40, 'B', 'Credits'); block(660, 162, 120, 40, 'C', 'Fee due'); block(660, 208, 120, 56, 'D', 'Today'); r(670, 236, 100, 18, 'dg-mk', 2);
  USMS_LINE(k, 'M650 276 H790'); ['⌂', '+', '▤', '✓', '৳'].forEach((t, i) => txt(668 + i * 26, 298, t, i ? 'dg-s' : 'dg-t2', 'middle'));
  txt(205, 336, '12 columns', 'dg-s', 'middle'); txt(520, 336, '8 columns', 'dg-s', 'middle'); txt(720, 336, '4 columns', 'dg-s', 'middle');
  return tipAreas(D.svg(800, 346, 'The student dashboard at three screen widths', k), [
    [12, 54, 82, 262, 'Menu: words', 'There is room, so the menu has words and is always visible.'],
    [422, 34, 30, 282, 'Menu: a narrow rail', 'Only symbols, with the word as a label for screen readers and on hover.'],
    [652, 276, 136, 42, 'Menu: under the thumb', 'The same five places at the bottom, where a thumb reaches them.'],
    [104, 60, 142, 120, 'A is always first', 'The next class is the reason most students open the app. It keeps the best place at every width.'],
    [104, 184, 288, 128, 'D shows what fits', 'A week on a desktop, two days on a tablet, today on a phone. The data is the same; the window on it is smaller.'],
    [658, 206, 124, 60, 'D, cut down', 'A five-day table in 120 px would be unreadable. One day, with a swipe for the next, is enough.']]);
};
FIGS['usms-templates'] = () => {
  const k = [], txt = (x, y, t, c, a) => k.push(TX(x, y, t, c || 'dg-s', a || 'start'));
  const r = (x, y, w, hh, cls, rx) => k.push(sv('rect', { x, y, width: w, height: hh, rx: rx == null ? 4 : rx, class: cls || 'dg-wf' }));
  const page = (x, t, w) => { txt(x + (w || 150) / 2, 14, t, 'dg-t', 'middle'); r(x, 30, w || 150, 250, 'dg-box', 14); r(x + 10, 42, (w || 150) * .55, 12, 'dg-mkt', 3); };
  page(10, 'List'); r(20, 64, 130, 20); txt(30, 74, 'Search or filter'); [0, 1, 2].forEach((i) => { r(20, 92 + i * 50, 130, 44); r(28, 100 + i * 50, 70, 8, 'dg-mkt', 2); r(28, 114 + i * 50, 50, 6, 'dg-wf2', 2); r(112, 106 + i * 50, 30, 16, 'dg-mk', 3); }); r(20, 250, 130, 20, 'dg-wf2');
  page(190, 'Detail'); r(200, 64, 130, 60, 'dg-box dg-fill1'); r(210, 74, 80, 12, 'dg-mkt', 2); r(210, 94, 50, 8, 'dg-wf2', 2); [0, 1, 2, 3].forEach((i) => { r(200, 136 + i * 18, 44, 7, 'dg-wf2', 2); r(256, 136 + i * 18, 74, 7, 'dg-mkt', 2); }); r(200, 218, 130, 24, 'dg-mk'); r(200, 248, 130, 24);
  page(370, 'Form'); [0, 1, 2].forEach((i) => { r(380, 66 + i * 44, 60, 8, 'dg-mkt', 2); r(380, 78 + i * 44, 130, 22); }); txt(382, 200, '! hint or error'); r(380, 218, 130, 24, 'dg-mk'); r(380, 248, 130, 24);
  page(550, 'Table (desktop)', 250); r(740, 40, 50, 18, 'dg-mk'); r(560, 66, 230, 18, 'dg-wf2'); [0, 1, 2, 3, 4, 5].forEach((i) => { USMS_LINE(k, `M560 ${108 + i * 24} H790`); [564, 630, 700, 756].forEach((x, j) => r(x, 92 + i * 24, [50, 56, 40, 28][j], 7, j === 1 ? 'dg-mkt' : 'dg-wf2', 2)); }); txt(562, 262, '1–20 of 418'); r(738, 252, 22, 18); r(766, 252, 22, 18);
  return tipAreas(D.svg(810, 290, 'Four page templates: list, detail, form and table', k), [
    [6, 2, 158, 284, 'List', 'Used by Register (S-03), My courses (S-06) and Payments. One card per thing, one main action on each card.'],
    [186, 2, 158, 284, 'Detail', 'Used by Confirm (S-04), Receipt (S-08) and Grade report (S-07). The most important value is at the top; labels on the left, values on the right.'],
    [366, 2, 158, 284, 'Form', 'Used by Log in (S-01) and Course offering (S-12). Label above the field, the message directly below, the main button last.'],
    [546, 2, 258, 284, 'Table', 'Used by Enter marks (S-09), Publish (S-10) and Student records (S-11). Only on large screens: staff work there, with many rows.']]);
};

/* ---------------------------------------------------------------- phones */
FIGS['usms-wire-login'] = () => {
  const { k, ph, btn, txt, box } = USMS_WF();
  ph(20, 'Log in'); txt(216, 90, 'বাংলা | EN', 'dg-s', 'end'); txt(32, 120, 'Student or staff ID', 'dg-t2'); box(32, 130, 186, 38); txt(42, 149, '0222310001'); txt(32, 186, 'Password', 'dg-t2'); k.push(sv('rect', { x: 32, y: 196, width: 186, height: 38, rx: 8, class: 'dg-errbox' })); txt(42, 215, '••••••••'); txt(210, 215, 'show', 'dg-s dg-u', 'end');
  txt(32, 252, '! ID or password is wrong.', 'dg-t2 dg-badt'); txt(32, 271, 'Two tries left before a lock.'); btn(32, 334, 186, 'Log in', true); btn(32, 380, 186, 'Forgot password?', false);
  ph(300, 'Account locked'); k.push(sv('rect', { x: 312, y: 110, width: 186, height: 112, rx: 8, class: 'dg-errbox' })); txt(324, 132, '! Locked until 10:35', 'dg-t2 dg-badt'); txt(324, 156, 'Five wrong passwords'); txt(324, 174, 'in a row.'); txt(324, 200, 'We have emailed you.'); txt(312, 250, 'Was it not you?', 'dg-t2'); txt(312, 270, 'Choose a new password now.'); btn(312, 334, 186, 'Reset password', true); btn(312, 380, 186, 'Back to log in', false);
  ph(580, 'Check your email'); USMS_OK(k, 685, 150, '✉'); txt(685, 206, 'If this ID exists, a link', 'dg-t2', 'middle'); txt(685, 224, 'is on its way to its', 'dg-t2', 'middle'); txt(685, 242, 'university address.', 'dg-t2', 'middle'); txt(685, 270, 'It works once, for 30 minutes.', 'dg-s', 'middle'); btn(592, 334, 186, 'Back to log in', true); btn(592, 380, 186, 'Send it again', false);
  USMS_GO(k, 232, 298, 220, '5th error'); USMS_GO(k, 512, 578, 352, 'reset');
  return tipAreas(D.svg(810, 440, 'Wireframes: log in, locked account and password reset', k), [
    [28, 108, 194, 64, 'One field for everybody', 'Students and staff use the same page (FR-01, FR-05). The system knows the role from the ID.'],
    [28, 240, 194, 44, 'Says how many tries are left', 'Nobody is locked out by surprise (FR-06). It does not say which of the two was wrong: that would help an attacker.'],
    [308, 106, 194, 120, 'A time, not a riddle', '“Locked until 10:35” can be planned with. “Try again later” cannot.'],
    [588, 194, 194, 88, 'Careful wording', 'The text is the same for a real and an invented ID, so nobody can test which IDs exist (FR-07).']]);
};
FIGS['usms-wire-home'] = () => {
  const { k, ph, btn, txt, box } = USMS_WF();
  ph(20, 'Hello, Nusrat'); box(32, 106, 186, 66, 'dg-box dg-fill1'); txt(42, 122, 'Next class'); txt(42, 140, 'CSE 309 · Room 412', 'dg-t2'); txt(42, 158, 'Tuesday 09:00');
  box(32, 180, 186, 44); txt(42, 195, '15 of 21 credits', 'dg-t2'); k.push(sv('rect', { x: 42, y: 208, width: 166, height: 7, rx: 3, class: 'dg-wf2' }), sv('rect', { x: 42, y: 208, width: 119, height: 7, rx: 3, class: 'dg-mk' }));
  box(32, 232, 186, 44); txt(42, 246, 'Tk 43,500', 'dg-t2'); txt(42, 264, 'due 31 January'); btn(160, 242, 50, 'Pay', true, 24);
  [['Register', 32, 288], ['My courses', 128, 288], ['Results', 32, 334], ['Fees', 128, 334]].forEach(([t, x, y]) => btn(x, y, 90, t, false, 40)); txt(125, 402, 'বাংলা  ·  Help  ·  Log out', 'dg-s', 'middle');
  ph(300, 'My courses'); txt(312, 112, 'Spring 2026 · 15 of 21 credits');
  [['CSE 203 Digital Logic', 'Sun, Tue 11:00 · 3 cr'], ['CSE 309 Operating Sys.', 'Tue, Thu 09:00 · 3 cr'], ['MAT 205 Statistics', 'Mon 14:00 · 3 cr']].forEach(([a, b], i) => { const y = 126 + i * 70; box(312, y, 186, 62); txt(322, y + 16, a, 'dg-t2'); txt(322, y + 33, b, 'dg-s'); btn(448, y + 38, 44, 'Drop', false, 20); });
  txt(312, 350, '▾ 2 more courses'); txt(312, 368, 'Drop is open until 25 January'); btn(312, 382, 186, 'Register another', true);
  ph(580, 'Drop CSE 309?'); box(592, 108, 186, 106); txt(604, 126, 'Operating Systems, Sec 2', 'dg-t2'); txt(604, 152, 'Credits after'); txt(768, 152, '12 of 21', 'dg-t2', 'end'); txt(604, 174, 'Fee after'); txt(768, 174, 'Tk 36,000', 'dg-t2', 'end'); txt(604, 196, 'Possible until'); txt(768, 196, '25 January', 'dg-t2', 'end');
  txt(592, 244, '! Others can take your seat.', 'dg-t2 dg-badt'); txt(592, 264, 'If you change your mind, you'); txt(592, 281, 'have to enroll again.'); btn(592, 334, 186, 'Keep the course', true); USMS_RED(k, 592, 380, 186, 'Drop CSE 309');
  USMS_GO(k, 232, 298, 306, 'My courses'); USMS_GO(k, 500, 578, 244, 'Drop');
  return tipAreas(D.svg(810, 440, 'Wireframes: dashboard, my courses and the drop dialog', k), [
    [28, 102, 194, 178, 'Three answers without a tap', 'Where do I have to be, how many credits do I have, what do I owe? Most visits end here.'],
    [28, 284, 194, 94, 'Four doors', 'One button per student use case: enroll, drop, results, pay (UC-03, UC-04, UC-07, UC-08).'],
    [308, 104, 194, 262, 'The same card as in Register', 'Students already know this card. Only the action changed from Enroll to Drop (FR-12).'],
    [588, 104, 194, 114, 'The result before the action', 'Credits and fee after the drop. 12 × 2,500 + 6,000 = 36,000 Tk (FR-18).'],
    [588, 328, 194, 92, 'The safe answer is the big one', 'A drop cannot be undone, so “Keep” gets the strong colour and “Drop” a red outline and its full name, never just “Yes”.']]);
};
FIGS['usms-alt-register'] = () => {
  const { k, ph, btn, txt, box } = USMS_WF();
  [[125, 'A  Cards  (chosen)'], [405, 'B  Week timetable'], [685, 'C  Search first']].forEach(([x, t], i) => k.push(TX(x, 22, t, 'dg-t' + (i ? '' : ' dg-okt'))));
  ph(20, 'Register'); txt(32, 112, '12 of 21 credits'); [['CSE 202 OOP Lab', 'Sec 3 · Sun 10:00', '4 seats left', 'Enroll', 1], ['CSE 308 Design Proj. I', 'Sec 1 · Mon 14:00', 'Full', 'Wait list', 0], ['CSE 309 Operating Sys.', 'Sec 2 · Tue 09:00', '12 seats left', 'Enroll', 1]].forEach(([a, b, c, t, p], i) => { const y = 126 + i * 84; box(32, y, 186, 74); txt(42, y + 17, a, 'dg-t2'); txt(42, y + 37, b); txt(42, y + 57, c); btn(146, y + 44, 64, t, !!p, 24); });
  ph(300, 'Register'); ['S', 'M', 'T', 'W', 'T'].forEach((d, i) => txt(342 + i * 35, 114, d, 'dg-t2', 'middle')); ['9', '10', '11', '14'].forEach((t, j) => { txt(316, 146 + j * 48, t, 'dg-s', 'middle'); [0, 1, 2, 3, 4].forEach((i) => box(326 + i * 35, 126 + j * 48, 32, 44, 'dg-box')); });
  const slot = (i, j, t, cls, tc) => { box(328 + i * 35, 128 + j * 48, 28, 40, cls); txt(342 + i * 35, 148 + j * 48, t, tc, 'middle'); };
  slot(0, 1, '202', 'dg-box dg-fill1', 'dg-t2'); slot(2, 0, '309', 'dg-box dg-fill1', 'dg-t2'); slot(4, 0, '309', 'dg-box dg-fill1', 'dg-t2'); slot(0, 2, '203', 'dg-mk', 'dg-t2 dg-onfill'); slot(2, 2, '203', 'dg-mk', 'dg-t2 dg-onfill'); slot(1, 3, '308', 'dg-wf2', 'dg-s');
  txt(312, 336, '■ yours   □ open   ▒ full'); btn(312, 380, 186, 'Choose a block', false);
  ph(580, 'Register'); box(592, 106, 186, 34); txt(602, 123, '⌕  cse 3'); btn(592, 148, 88, '✓ Seats left', false, 26); btn(688, 148, 90, '✓ No clash', false, 26); txt(592, 192, '2 sections found', 'dg-t2');
  [['CSE 309, Sec 2', 'Tue, Thu 09:00 · 12 left'], ['CSE 315, Sec 1', 'Wed 11:00 · 7 left']].forEach(([a, b], i) => { const y = 206 + i * 56; box(592, y, 186, 48); txt(602, y + 16, a, 'dg-t2'); txt(602, y + 33, b); txt(768, y + 24, '›', 'dg-t', 'end'); }); txt(592, 336, 'CSE 308 is full, not shown.');
  return tipAreas(D.svg(810, 440, 'Three layouts for the same screen: cards, week timetable, search first', k), [
    [16, 34, 218, 400, 'A: cards', 'Everything needed for the decision is on the card: time, section, seats. Works from 360 px. Weak point: with 40 sections the list is long, so C’s filters were added above it.'],
    [296, 34, 218, 400, 'B: week timetable', 'Clashes are visible at once, and that is its strength. But a block 28 px wide is below the 44 px target, and there is no room for seats or section.'],
    [576, 34, 218, 400, 'C: search first', 'Fast for students who know the course code. First-year students do not, and a full course simply disappears, so they think it is not offered.']]);
};
FIGS['usms-wire-states'] = () => {
  const { k, ph, btn, txt, box } = USMS_WF();
  const g = (x, y, w, hh) => k.push(sv('rect', { x, y, width: w, height: hh, rx: 3, class: 'dg-wf2' }));
  ph(20, 'Register'); txt(32, 112, 'Loading open sections …'); [0, 1, 2].forEach((i) => { const y = 126 + i * 84; box(32, y, 186, 74, 'dg-box dg-dash'); g(42, y + 13, 110, 9); g(42, y + 33, 84, 7); g(42, y + 52, 60, 7); g(146, y + 44, 64, 22); });
  ph(300, 'Register'); box(312, 106, 186, 34); txt(322, 123, '⌕  cse 4, Friday'); txt(405, 196, 'No section matches', 'dg-t', 'middle'); txt(405, 222, 'There are 6 sections of CSE 4xx,', 'dg-s', 'middle'); txt(405, 240, 'but none of them on Friday.', 'dg-s', 'middle'); btn(312, 334, 186, 'Show all 6 sections', true); btn(312, 380, 186, 'Clear the search', false);
  ph(580, 'CSE 308 is full'); box(592, 106, 186, 92); txt(604, 124, 'Section 1, Mon 14:00', 'dg-t2'); txt(604, 146, '35 of 35 seats taken'); txt(604, 164, '3 on the waiting list'); txt(604, 184, 'You would be number 4', 'dg-t2'); box(592, 210, 186, 58, 'dg-box dg-fill1'); txt(604, 228, 'Free now: Section 2', 'dg-t2'); txt(604, 248, 'Wed 11:00 · 5 seats left'); btn(592, 334, 186, 'See Section 2', true); btn(592, 380, 186, 'Join waiting list', false);
  return tipAreas(D.svg(810, 440, 'Wireframes: loading, nothing found, section full', k), [
    [16, 34, 218, 400, 'Loading', 'Grey shapes stand where the cards will be, so nothing jumps. NFR-01 allows two seconds; after ten, a message with “Try again” replaces them.'],
    [296, 34, 218, 400, 'Nothing found', 'It says why the list is empty and offers the nearest thing that does exist. A blank page looks like a fault.'],
    [576, 34, 218, 400, 'Full', 'First another way to reach the goal, then the waiting list (FR-08). What happens when a seat becomes free is still open: TBD-2.']]);
};
FIGS['usms-wire-payfail'] = () => {
  const { k, ph, btn, txt, box } = USMS_WF();
  ph(20, 'Waiting for payment'); txt(125, 150, '32 of 60 seconds', 'dg-t', 'middle'); k.push(sv('rect', { x: 32, y: 170, width: 186, height: 10, rx: 4, class: 'dg-wf2' }), sv('rect', { x: 32, y: 170, width: 99, height: 10, rx: 4, class: 'dg-mk' })); txt(125, 212, 'Please do not pay again', 'dg-t2', 'middle'); txt(125, 230, 'and keep this page open.', 'dg-t2', 'middle'); txt(125, 262, 'Tk 43,500 · Spring 2026', 'dg-s', 'middle');
  ph(300, 'Not paid yet'); k.push(sv('rect', { x: 312, y: 108, width: 186, height: 92, rx: 8, class: 'dg-errbox' })); txt(324, 128, '! The gateway did not', 'dg-t2 dg-badt'); txt(324, 146, '   answer in time.', 'dg-t2 dg-badt'); txt(324, 170, 'Your fee is still open.'); txt(324, 188, 'You can try again now.'); txt(312, 230, 'Was money taken?', 'dg-t2'); txt(312, 250, 'Show the accounts office'); txt(312, 268, 'this number: INV-26-0417'); btn(312, 334, 186, 'Try again', true); btn(312, 380, 186, 'Pay another way', false);
  ph(580, 'Payments'); [['Spring 2026', 'Tk 43,500', '● Due 31 January', 1], ['Fall 2025', 'Tk 33,500', '✓ Paid, receipt 01377', 0], ['Summer 2025', 'Tk 28,500', '✓ Paid, receipt 00912', 0]].forEach(([a, b, c, d], i) => { const y = 108 + i * 68; box(592, y, 186, 58, d ? 'dg-box dg-fill2' : 'dg-wf'); txt(602, y + 19, a, 'dg-t2'); txt(768, y + 19, b, 'dg-t2', 'end'); txt(602, y + 40, c); }); btn(592, 334, 186, 'Pay Tk 43,500', true); btn(592, 380, 186, 'All receipts (PDF)', false);
  USMS_GO(k, 232, 298, 176, '60 s over'); USMS_GO(k, 512, 578, 300, 'later');
  return tipAreas(D.svg(810, 440, 'Wireframes: waiting for the gateway, payment not completed, list of payments', k), [
    [16, 34, 218, 400, 'An honest wait', 'It shows how long the wait can be and the one thing that would make it worse: paying twice (FR-21).'],
    [296, 34, 218, 400, 'Failure without panic', 'What happened, what it means for the fee, and what to do, in that order. The number helps the accounts office to find the case.'],
    [576, 34, 218, 400, 'Where do I stand?', 'Open first, paid below. Words and symbols carry the status, the colour only supports them.']]);
};
FIGS['usms-wire-results'] = () => {
  const { k, ph, btn, txt, box } = USMS_WF();
  const row = (x, y, a, b, c) => { txt(x, y, a, 'dg-t2'); txt(x + 106, y, b, 'dg-s', 'middle'); txt(x + 186, y, c, 'dg-t2', 'end'); USMS_LINE(k, `M${x} ${y + 14} H${x + 186}`); };
  ph(20, 'Results · Fall 2025'); box(32, 106, 186, 54, 'dg-box dg-fill1'); txt(44, 124, 'Semester GPA'); txt(44, 144, '11 credits'); txt(206, 134, '3.59', 'dg-t', 'end');
  row(32, 184, 'CSE 103', '3 cr', 'A−  3.50'); row(32, 214, 'MAT 103', '3 cr', 'A  3.75'); row(32, 244, 'PHY 101', '3 cr', 'B+  3.25'); row(32, 274, 'ENG 101', '2 cr', 'A+  4.00'); btn(32, 334, 186, 'Download PDF', false); btn(32, 380, 186, 'All semesters', true);
  ph(300, 'Results · Spring 2026'); k.push(sv('circle', { cx: 405, cy: 150, r: 30, class: 'dg-wf2' })); txt(405, 150, '…', 'dg-t', 'middle'); txt(405, 206, 'Not published yet', 'dg-t', 'middle'); txt(405, 232, 'The registrar office publishes', 'dg-s', 'middle'); txt(405, 250, 'all results of a semester together.', 'dg-s', 'middle'); txt(405, 276, 'You will get an email.', 'dg-t2', 'middle'); btn(312, 380, 186, 'See Fall 2025', true);
  ph(580, 'All semesters'); box(592, 106, 186, 54, 'dg-box dg-fill1'); txt(604, 124, 'CGPA'); txt(604, 144, '32 credits'); txt(766, 134, '3.48', 'dg-t', 'end');
  row(592, 184, 'Fall 2025', '11 cr', '3.59'); row(592, 214, 'Summer 2025', '9 cr', '3.50'); row(592, 244, 'Spring 2025', '12 cr', '3.38'); txt(592, 282, 'How is this calculated?', 'dg-s dg-u'); btn(592, 380, 186, 'Download PDF', false);
  return tipAreas(D.svg(810, 440, 'Wireframes: results of one semester, results not published, all semesters', k), [
    [28, 102, 194, 62, 'The number people came for', '(3 × 3.50 + 3 × 3.75 + 3 × 3.25 + 2 × 4.00) ÷ 11 = 39.5 ÷ 11 = 3.59 (FR-16).'],
    [28, 170, 194, 122, 'Letter and grade point', 'Both are shown, so a student can check the average (BR-05).'],
    [296, 34, 218, 400, 'Empty, with a reason', 'Results are visible only after publication (BR-03). The screen says who does it and how you will hear of it, so nobody reloads the page all day.'],
    [588, 102, 194, 62, 'CGPA', '(39.5 + 31.5 + 40.5) ÷ 32 = 111.5 ÷ 32 = 3.48. It uses all credits, not the average of the three GPAs.']]);
};
FIGS['usms-wire-bangla'] = () => {
  const { k, ph, btn, txt, box } = USMS_WF();
  txt(125, 22, 'English', 'dg-t', 'middle'); txt(405, 22, 'Bangla', 'dg-t', 'middle');
  ph(20, 'Register'); txt(32, 112, '12 of 21 credits'); [['CSE 202 OOP Lab', 'Sec 3 · Sun 10:00', '4 seats left', 'Enroll', 1], ['CSE 308 Design Proj. I', 'Sec 1 · Mon 14:00', 'Full', 'Wait list', 0]].forEach(([a, b, c, t, p], i) => { const y = 126 + i * 84; box(32, y, 186, 74); txt(42, y + 17, a, 'dg-t2'); txt(42, y + 37, b); txt(42, y + 57, c); btn(146, y + 44, 64, t, !!p, 24); });
  ph(300, 'নিবন্ধন'); txt(312, 112, '২১ ক্রেডিটের মধ্যে ১২'); [['CSE 202 OOP Lab', 'সেকশন ৩ · রবি ১০:০০', '৪টি আসন বাকি', 'নিবন্ধন করুন', 1], ['CSE 308 Design Proj. I', 'সেকশন ১ · সোম ১৪:০০', 'আসন পূর্ণ', 'অপেক্ষমাণ তালিকায় যোগ দিন', 0]].forEach(([a, b, c, t, p], i) => { const y = 126 + i * 112; box(312, y, 186, 104); txt(322, y + 17, a, 'dg-t2'); txt(322, y + 37, b); txt(322, y + 57, c); btn(322, y + 70, 166, t, !!p, 28); });
  [['1', 'Course codes and titles stay', 'as they are printed elsewhere.'], ['2', 'Bangla digits in running text,', 'the 24-hour clock in both.'], ['3', 'The button moved below the', 'text and takes the full width:', '“Wait list” became four words.'], ['4', 'Line height 1.5 instead of 1.4:', 'vowel signs need the room.']].reduce((y, [n, ...ls]) => { k.push(sv('circle', { cx: 556, cy: y, r: 10, class: 'dg-mk' }), TX(556, y, n, 'dg-t2 dg-onfill')); ls.forEach((t, i) => txt(576, y + i * 18, t, i ? 'dg-s' : 'dg-s')); return y + ls.length * 18 + 20; }, 130);
  return tipAreas(D.svg(810, 440, 'The Register screen in English and in Bangla', k), [
    [140, 166, 74, 32, 'Fits in English', 'Six letters in 64 px. This is the case most teams design for, and then they translate.'],
    [318, 306, 174, 32, 'Does not fit in Bangla', 'In a 64 px button this label would need four lines. So the card layout had to change, not the translation.']]);
};

/* ---------------------------------------------------------------- desktop */
FIGS['usms-wire-publish'] = () => {
  const { k, txt, r, btn } = USMS_DESK('R. Ahmed', 'Publish results', 450);
  txt(190, 74, 'Publish results · Spring 2026', 'dg-t'); txt(190, 98, '46 of 47 sections have submitted their marks'); r(190, 110, 680, 8, 'dg-wf2', 3); r(190, 110, 665, 8, 'dg-mk', 3);
  r(190, 132, 680, 28, 'dg-wf2', 3); [[200, 'Section'], [380, 'Teacher'], [560, 'Marks'], [690, 'Status']].forEach(([x, t]) => txt(x, 146, t, 'dg-t2'));
  [['MAT 205, Section 1', 'A. Rahman', '0 of 42', '! Missing'], ['CSE 202, Section 3', 'Dr. S. Karim', '38 of 38', '✓ Submitted'], ['CSE 308, Section 1', 'N. Chowdhury', '35 of 35', '✓ Submitted'], ['CSE 309, Section 2', 'Dr. M. Hasan', '40 of 40', '✓ Submitted']].forEach(([a, b, c, d], i) => { const y = 178 + i * 38; txt(200, y, a, 'dg-t2'); txt(380, y, b); txt(560, y, c); txt(690, y, d, i ? 'dg-s' : 'dg-t2 dg-badt'); if (!i) btn(786, y - 15, 84, 'Remind', false); USMS_LINE(k, `M190 ${y + 20} H870`); });
  txt(200, 334, '… 43 more, all submitted'); txt(190, 390, 'Publishing is possible when MAT 205, Section 1 is in.', 'dg-t2'); txt(190, 410, 'Students see results only after this step.'); r(710, 382, 160, 34, 'dg-wf2', 8); txt(790, 399, 'Publish results', 'dg-s', 'middle');
  return tipAreas(D.svg(900, 450, 'Wireframe: publish the results of a semester (desktop)', k, { scale: 1 }), [
    [184, 60, 692, 62, 'One number tells the story', '46 of 47. The office does not need to scroll through the table to know whether it can publish.'],
    [184, 162, 692, 36, 'Problems first', 'The one missing section is at the top, with the action that solves it beside it.'],
    [184, 374, 692, 50, 'A locked button that explains itself', 'A grey button alone is a riddle. The sentence beside it names the section it is waiting for (FR-15, BR-03).']]);
};
FIGS['usms-wire-records'] = () => {
  const { k, txt, r, btn } = USMS_DESK('R. Ahmed', 'Students', 450);
  r(186, 58, 200, 32); txt(196, 74, '⌕  nusrat'); txt(188, 108, '3 of 8,012 students'); [['Nusrat Jahan', '0222310001 · CSE', 1], ['Nusrat Karim', '0221120044 · EEE', 0], ['Nusrat Alam', '0219340102 · BBA', 0]].forEach(([a, b, on], i) => { r(186, 120 + i * 54, 200, 48, on ? 'dg-box dg-fill1' : 'dg-box', 5); txt(196, 136 + i * 54, a, 'dg-t2'); txt(196, 154 + i * 54, b); });
  USMS_LINE(k, 'M400 44 V440'); txt(418, 74, 'Nusrat Jahan', 'dg-t'); r(530, 62, 64, 24, 'dg-box', 12); txt(562, 74, '✓ Active', 'dg-s', 'middle'); btn(640, 58, 66, 'Edit', false); btn(716, 58, 154, 'Deactivate …', false);
  [['Programme', 'BSc in CSE, semester 4'], ['Phone', '01819-234-567'], ['Credit limit', '21 (no probation)'], ['This semester', '15 credits, fee open']].forEach(([a, b], i) => { txt(418, 112 + i * 26, a); txt(540, 112 + i * 26, b, 'dg-t2'); });
  txt(418, 236, 'History of changes', 'dg-t'); r(418, 250, 452, 26, 'dg-wf2', 3); [[428, 'When, who'], [580, 'Field'], [680, 'Before → after']].forEach(([x, t]) => txt(x, 263, t, 'dg-t2'));
  [['12 Jan 10:14, R. Ahmed', 'Phone', '01711-… → 01819-…'], ['5 Jan 09:02, system', 'Semester', '3 → 4'], ['2 Sep 15:40, T. Begum', 'Credit limit', '15 → 21']].forEach(([a, b, c], i) => { const y = 292 + i * 32; txt(428, y, a); txt(580, y, b); txt(680, y, c, 'dg-t2'); USMS_LINE(k, `M418 ${y + 16} H870`); }); txt(418, 412, 'Entries cannot be changed or deleted.');
  return tipAreas(D.svg(900, 450, 'Wireframe: student record with change history (desktop)', k, { scale: 1 }), [
    [182, 54, 208, 228, 'List and record side by side', 'The office opens many records a day. The list stays, so the next student is one click away.'],
    [412, 98, 300, 106, 'Read first, edit later', 'The record opens as plain text. Fields appear only after Edit, so nobody changes a number by accident (FR-22).'],
    [710, 54, 164, 42, 'Deactivate, not delete', 'Results must be kept, so a record is switched off. The dots say that a question follows.'],
    [412, 226, 462, 196, 'Who changed what', 'User, time, old and new value for every change (FR-24). It answers the question “Who raised this limit?” without a phone call.']]);
};
FIGS['usms-wire-offering'] = () => {
  const { k, txt, r, btn } = USMS_DESK('R. Ahmed', 'Course offerings', 450);
  txt(190, 74, 'CSE 309 Operating Systems · Section 2', 'dg-t'); txt(190, 96, 'Spring 2026');
  const f = (x, y, w, l, v, bad) => { txt(x, y, l, 'dg-t2'); r(x, y + 10, w, 32, bad ? 'dg-errbox' : 'dg-wf', 5); txt(x + 10, y + 26, v); };
  f(190, 122, 200, 'Teacher', 'Dr. M. Hasan   ▾'); f(406, 122, 200, 'Room', '412 (45 seats)   ▾'); f(190, 188, 200, 'Days', 'Tue, Thu   ▾'); f(406, 188, 200, 'Time', '09:00 – 10:30   ▾'); f(190, 254, 200, 'Seats', '25', true); txt(190, 310, '! 28 students are enrolled.', 'dg-t2 dg-badt'); txt(190, 328, 'Enter 28 or more, up to 45.'); f(406, 254, 200, 'Prerequisite', 'CSE 103  ✕    + add');
  btn(190, 378, 120, 'Cancel', false); r(446, 378, 160, 34, 'dg-wf2', 8); txt(526, 395, 'Save changes', 'dg-s', 'middle');
  r(640, 64, 230, 348, 'dg-box dg-fill1', 6); txt(656, 86, 'What this change does', 'dg-t'); ['28 students are enrolled', '12 of 40 seats are free', 'Room 412 is free at this time', 'Dr. Hasan has no clash'].forEach((t, i) => txt(656, 118 + i * 28, (i < 2 ? '·  ' : '✓  ') + t)); USMS_LINE(k, 'M656 236 H854'); txt(656, 258, 'After saving', 'dg-t2'); txt(656, 280, 'All 28 students get an email'); txt(656, 298, 'if day, time or room changes.');
  return tipAreas(D.svg(900, 450, 'Wireframe: edit a course offering (desktop)', k, { scale: 1 }), [
    [184, 108, 430, 128, 'Pairs stand side by side', 'Teacher and room, days and time: two columns shorten the form. On a phone the same fields stand below each other.'],
    [184, 242, 212, 98, 'Checked while typing', 'The limit comes from the data: 28 enrolled, 45 chairs. The message gives both numbers, so the next try is right (FR-23).'],
    [636, 60, 238, 356, 'Consequences beside the form', 'The panel shows who is affected before anything is saved. This prevents more mistakes than a warning afterwards.']]);
};

/* ---------------------------------------------------------------- the parts all screens are built from */
FIGS['usms-components'] = () => {
  const k = [], txt = (x, y, t, c, a) => k.push(TX(x, y, t, c || 'dg-s', a || 'start'));
  const r = (x, y, w, hh, cls, rx) => k.push(sv('rect', { x, y, width: w, height: hh, rx: rx == null ? 8 : rx, class: cls || 'dg-wf' }));
  txt(20, 16, 'Button', 'dg-t'); [['Primary', 'dg-mk', 'dg-t2 dg-onfill'], ['Secondary', 'dg-wf', 'dg-t2'], ['Disabled', 'dg-wf2', 'dg-s'], ['Danger', 'dg-errbox', 'dg-t2 dg-badt']].forEach(([t, c, tc], i) => { r(20, 34 + i * 54, 150, 44, c); txt(95, 56 + i * 54, t, tc, 'middle'); });
  txt(20, 264, '44 high, padding 24');
  txt(210, 16, 'Field', 'dg-t'); [['Default', '0222310001', 'dg-wf'], ['Focus', '0222310001|', 'dg-box xf-sel'], ['Error', '105', 'dg-errbox']].forEach(([l, v, c], i) => { txt(210, 42 + i * 74, 'Label: ' + l, 'dg-t2'); r(210, 52 + i * 74, 180, 40, c); txt(222, 72 + i * 74, v); }); txt(210, 254, '! 0–100 only', 'dg-t2 dg-badt');
  txt(430, 16, 'Status tag', 'dg-t'); [['4 seats left', 'dg-box dg-fill1'], ['Full', 'dg-wf2'], ['✓ Paid', 'dg-box dg-fill1'], ['● Due 31 Jan', 'dg-box dg-fill2']].forEach(([t, c], i) => { r(430, 36 + i * 40, 112, 28, c, 14); txt(486, 50 + i * 40, t, 'dg-t2', 'middle'); }); txt(430, 212, 'Always a word,'); txt(430, 230, 'never only a colour');
  txt(580, 16, 'Section card', 'dg-t'); r(580, 34, 214, 84); txt(592, 54, 'CSE 309 Operating Systems', 'dg-t2'); txt(592, 76, 'Sec 2 · Tue, Thu 09:00'); txt(592, 98, '12 seats left'); r(722, 84, 64, 26, 'dg-mk'); txt(754, 97, 'Enroll', 'dg-t2 dg-onfill', 'middle');
  txt(580, 146, 'Message', 'dg-t'); r(580, 160, 214, 46, 'dg-box dg-fill1'); txt(592, 175, '✓ Enrolled in CSE 309', 'dg-t2'); txt(592, 193, '15 of 21 credits'); r(580, 214, 214, 46, 'dg-errbox'); txt(592, 229, '! Time clash with CSE 203', 'dg-t2 dg-badt'); txt(592, 247, 'Both are on Tuesday 11:00');
  return tipAreas(D.svg(810, 276, 'USMS component sheet: buttons, fields, tags, cards and messages', k), [
    [14, 28, 162, 222, 'Four buttons, not fourteen', 'One primary per screen. Danger is only for actions that cannot be undone, and it names the action.'],
    [204, 28, 192, 238, 'Field', 'The label stays above the field. Focus has a thick border, an error has a border and a sentence.'],
    [424, 30, 126, 210, 'Status tag', 'Used on cards, payments and sections. Twelve characters at most, so it never wraps.'],
    [574, 28, 226, 96, 'Section card', 'Used in Register, My courses and the waiting list. The whole card can be tapped, not only the button (a finding from the first test).'],
    [574, 156, 226, 108, 'Message', 'Two lines: what happened, then what it means. The same order in every message.']]);
};
