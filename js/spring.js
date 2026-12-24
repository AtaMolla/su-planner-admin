/* Spring page (spring.html): our Spring 2026-27 timetable next to SU's own spring times. Data: data/spring-timetable.js
   (one timetable for all programs; ?p=ie shows IE's courses and pairs in it). The clashes are counted here, from the times. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const esc = A.esc;
  const D = window.SPRING_TIMETABLE;
  const ROWS = 11;                                   // 08:40 ... 18:40
  const DAY = 'MTWRF';
  const KIND = { Lec: 'Lecture', Rec: 'Recitation', Lab: 'Lab' };
  const $ = (id) => document.getElementById(id);
  const num = (n) => n.toLocaleString('en-US');
  const IDS = ['ie', 'cs', 'dsa', 'ee', 'mat', 'me', 'bio', 'econ', 'psir', 'psy', 'vacd', 'mgmt'];

  const ask = new URLSearchParams(location.search).get('p') || A.remember('program', 'combined');
  const PROG = IDS.includes(ask) ? ask : 'combined';
  if (ask !== 'first') A.save('program', PROG);
  const ALL = PROG === 'combined';
  const mine = (c) => ALL || c.progs[PROG];
  const CODES = Object.keys(D.courses).filter((c) => mine(D.courses[c]));
  const yearOf = (code) => { const y = D.courses[code].years; return ALL ? Math.min(...Object.values(y)) : y[PROG]; };
  const required = (code) => { const p = D.courses[code].progs; return ALL ? Object.values(p).includes('req') : p[PROG] === 'req'; };
  const students = (code) => D.courses[code].students;
  const PAIRS = D.pairs.filter((p) => ALL || p[2].split(' ').includes(PROG));

  // ---------- times ----------
  const slot = (h) => DAY.indexOf(h[0]) * ROWS + Number(h.slice(1)) - 8;
  const label = (hrs) => A.slotsLabel(hrs.map((s) => Math.floor(s / ROWS) * A.ROWS + (s % ROWS)));
  const table = (col) => new Map(CODES.map((code) => [code, D.courses[code].classes.map((k) => ({ kind: k[0], sec: k[1], who: k[2], hrs: k[col].split(' ').map(slot) }))]));
  const TABLES = { ours: table(3), su: table(4) };
  const NAME = { ours: 'Our timetable', su: "SU's times" };

  // ---------- clashes: no choice of one lecture, one recitation and one lab of each course works ----------
  function ways(classes) {
    let out = [[]];
    for (const kind of new Set(classes.map((k) => k.kind))) {
      out = out.flatMap((w) => classes.filter((k) => k.kind === kind && !k.hrs.some((h) => w.includes(h))).map((k) => [...w, ...k.hrs]));
    }
    return out;
  }
  function clashesOf(t) {
    const W = new Map([...t].map(([code, classes]) => [code, ways(classes)]));
    return PAIRS.filter(([a, b]) => !W.get(a).some((x) => W.get(b).some((y) => !x.some((h) => y.includes(h)))));
  }
  const BAD = { ours: clashesOf(TABLES.ours), su: clashesOf(TABLES.su) };
  const weight = ([a, b]) => students(a) + students(b);
  const score = (pairs) => pairs.reduce((t, p) => t + weight(p), 0);

  // ---------- colours: required dark, core electives light, as on the Fall page ----------
  const YEARS = [2, 3, 4].filter((y) => CODES.some((c) => yearOf(c) === y));
  const STYLE = new Map();
  for (const y of YEARS) for (const req of [true, false]) {
    const list = CODES.filter((c) => yearOf(c) === y && required(c) === req);
    list.forEach((c, i) => {
      const h = Math.round((i * 360) / list.length + (req ? 215 : 12)) % 360;
      STYLE.set(c, req ? `background:hsl(${h} 62% 31%);color:#fff;border-color:hsl(${h} 62% 31%)` : `background:hsl(${h} 75% 88%);color:hsl(${h} 70% 20%);border-color:hsl(${h} 55% 55%)`);
    });
  }
  const state = { table: 'ours', earlier: false, who: A.remember('week-instructors', 'yes') === 'yes' };
  const fixed = (code) => /^(HUM 201|SPS 303)/.test(code);
  const chip = (code, k) => {
    const what = !k ? '' : `${k.sec ? `-${esc(k.sec)}` : ''}${k.kind === 'Lec' ? '' : ` <i>${esc(KIND[k.kind].toLowerCase())}</i>`}`;
    return `<div class="as-chip" data-c="${esc(code)}" style="${STYLE.get(code)}">${esc(code)}${what}${fixed(code) ? '' : ` (${students(code)})`}${k && k.kind === 'Lec' && state.who && k.who ? `<small>${esc(k.who)}</small>` : ''}</div>`;
  };

  function renderTop() {
    $('program').innerHTML = [['combined', 'Combined'], ...IDS.map((p) => [p, p.toUpperCase()])].map(([p, l]) => `<a href="?p=${p}"${p === PROG ? ' aria-current="true"' : ''}>${l}</a>`).join('');
    $('prog-name').textContent = ALL ? "all programs'" : `${PROG.toUpperCase()}'s`;
    const s = { ours: score(BAD.ours), su: score(BAD.su) };
    const lower = s.su ? ` <small>${Math.round((100 * (s.su - s.ours)) / s.su)}% lower</small>` : '';
    const tiles = [[num(s.su), "Score, SU's times"], [num(s.ours) + lower, 'Score, our timetable'], [num(BAD.su.length), `Clashing pairs, SU's times (of ${num(PAIRS.length)})`], [num(BAD.ours.length), 'Clashing pairs, our timetable']];
    if (ALL) tiles.push([num(D.noSeat), 'Students without a seat, our timetable']);
    $('tiles').innerHTML = tiles.map(([v, l]) => `<div class="tile"><b>${v}</b><span>${esc(l)}</span></div>`).join('');
    $('proof').innerHTML = ALL
      ? `<b>Not proven to be the best.</b> Gurobi showed that no timetable under these rules can score below ${num(D.bound)}, so a better one may exist. The lowest score found was 2,305; this one scores ${num(D.objective)} because it spreads the big lectures, so that far fewer students have no seat.`
      : `This is ${PROG.toUpperCase()}'s part of the one timetable made for all programs together, not a timetable made for ${PROG.toUpperCase()} alone.`;
  }
  function renderPairs() {
    const was = new Set(BAD.su.map((p) => p.join()));
    const list = [...BAD.ours].sort((a, b) => weight(b) - weight(a));
    $('pairs').innerHTML = list.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>Courses that always meet</th><th>Students in both</th><th>At SU's times</th></tr></thead><tbody>${list.map((p) => `<tr><td>${esc(p[0])} and ${esc(p[1])}</td><td>${num(weight(p))}</td><td>${was.has(p.join()) ? 'Also clashes' : '<span class="badge warn">New clash</span>'}</td></tr>`).join('')}</tbody></table></div>` : '<p>None.</p>';
    $('pairs-title').textContent = `Clashes left in our timetable (${list.length}, ${list.filter((p) => !was.has(p.join())).length} of them new)`;
  }
  function renderSeats() {
    const rows = D.rooms.filter((r) => r[3] > r[6] && CODES.includes(r[0])).sort((a, b) => (b[3] - b[6]) - (a[3] - a[6]));
    $('seats').innerHTML = rows.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>Class</th><th>Students</th><th>Room</th><th>Seats</th><th>Without a seat</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r[0])}${r[1] ? `-${esc(r[1])}` : ''} ${esc(r[2] || 'lecture')}</td><td>${r[3]}</td><td>${esc([...new Set(r[5])].join(' / '))}</td><td>${r[6]}</td><td>${r[3] - r[6]}</td></tr>`).join('')}</tbody></table></div>` : '<p>None.</p>';
    $('seats-title').textContent = `Classes bigger than their room (${rows.length})`;
  }
  function courseTable(codes) {
    const other = state.table === 'ours' ? TABLES.su : TABLES.ours;
    const line = (code, k, i) => `<div>${k.sec ? `<b>${esc(k.sec)}</b> ` : ''}${k.kind === 'Lec' ? '' : `${KIND[k.kind]}: `}${esc(label(k.hrs))}${state.table === 'ours' && label(other.get(code)[i].hrs) !== label(k.hrs) ? ` <span class="small muted">SU: ${esc(label(other.get(code)[i].hrs))}</span>` : ''}${k.kind === 'Lec' ? ` <span class="small muted">${esc(k.who || (fixed(code) ? '' : 'no instructor listed'))}</span>` : ''}</div>`;
    const rooms = (code) => { const by = new Map(); for (const r of D.rooms) if (r[0] === code) { const k = `${r[2] ? A.S.esc(r[2][0].toUpperCase() + r[2].slice(1)) : 'Lecture'}${r[1] ? ` ${esc(r[1])}` : ''}`; by.set(k, `${esc([...new Set(r[5])].join(' / '))}`); } return [...by].map(([k, v]) => `<div><span class="small muted">${k}:</span> ${v}</div>`).join('') || '–'; };
    return `<div class="table-wrap"><table class="data"><thead><tr><th>Course</th><th>Lecture</th><th>Recitation or lab (one of each kind)</th>${state.table === 'ours' ? '<th>Rooms</th>' : ''}</tr></thead><tbody>${codes.map((code) => {
      const c = TABLES[state.table].get(code), all = c.map((k, i) => [k, i]);
      const progs = Object.entries(D.courses[code].progs).map(([p, s]) => `${p.toUpperCase()} ${s === 'req' ? 'required' : 'core'}`).join(', ');
      return `<tr><td>${chip(code)}<div class="small muted">${esc(A.courseName(code))} · ${esc(progs)}</div></td><td>${all.filter(([k]) => k.kind === 'Lec').map(([k, i]) => line(code, k, i)).join('') || '–'}</td><td>${all.filter(([k]) => k.kind !== 'Lec').map(([k, i]) => line(code, k, i)).join('') || '–'}</td>${state.table === 'ours' ? `<td>${fixed(code) ? "SU's rooms" : rooms(code)}</td>` : ''}</tr>`;
    }).join('')}</tbody></table></div>`;
  }
  function renderYears() {
    const t = TABLES[state.table];
    const open = new Set([...document.querySelectorAll('#years details[open]')].map((d) => d.dataset.y));
    $('view').innerHTML = Object.entries(NAME).map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === state.table}">${esc(l)}</button>`).join('');
    $('years').innerHTML = YEARS.map((y) => {
      const codes = CODES.filter((c) => yearOf(c) === y || (state.earlier && yearOf(c) < y));
      const row = (req) => { const l = codes.filter((c) => required(c) === req); return l.length ? `<div class="as-key"><span class="small muted">${req ? 'Required' : 'Core electives'}</span>${l.map((c) => chip(c)).join('')}</div>` : ''; };
      let g = `<div class="table-wrap"><table class="as-grid"><thead><tr><th></th>${A.DAY_NAMES.map((d) => `<th>${d}</th>`).join('')}</tr></thead><tbody>`;
      for (let r = 0; r < ROWS; r++) {
        g += `<tr><th>${A.rowStart(r)}</th>`;
        for (let d = 0; d < 5; d++) {
          const s = d * ROWS + r;
          g += `<td>${codes.flatMap((c) => t.get(c).filter((k) => k.hrs.includes(s)).map((k) => chip(c, k))).join('') || (state.table === 'ours' && d === 4 && (r === 4 || r === 5) ? '<span class="muted small">prayer</span>' : '')}</td>`;
        }
        g += '</tr>';
      }
      return `<section class="as-year"><h3 class="as-h">Year ${y}</h3>${row(true)}${row(false)}${g}</tbody></table></div><details data-y="${y}"${open.has(String(y)) ? ' open' : ''}><summary>Course times and rooms</summary>${courseTable(codes)}</details></section>`;
    }).join('');
  }
  const guess = CODES.filter((c) => D.courses[c].from === 'median'), fall = CODES.filter((c) => D.courses[c].from === 'this fall');
  $('students-note').textContent = `Students = everyone in the course last spring (Spring 2025-2026, SU's class search), because registration for ${D.termName} is not open yet.${fall.length ? ` This fall's number: ${fall.join(', ')}.` : ''}${guess.length ? ` Not open last spring, so a middle value (${students(guess[0])}) is used: ${guess.join(', ')}.` : ''}`;

  $('who').checked = state.who;
  $('who').addEventListener('change', () => { state.who = $('who').checked; A.save('week-instructors', state.who ? 'yes' : 'no'); renderYears(); });
  $('earlier').addEventListener('change', () => { state.earlier = $('earlier').checked; renderYears(); });
  $('view').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) { state.table = b.dataset.v; renderYears(); $('view').querySelector(`[data-v="${state.table}"]`).focus(); } });
  $('years').addEventListener('mouseover', (ev) => {               // pointing at a class lights up its course in that week
    const code = ev.target.closest('.as-chip')?.dataset.c;
    document.querySelectorAll('#years .as-chip.off').forEach((x) => x.classList.remove('off'));
    if (code) ev.target.closest('.as-year').querySelectorAll('.as-chip').forEach((x) => x.classList.toggle('off', x.dataset.c !== code));
  });
  $('years').addEventListener('mouseleave', () => document.querySelectorAll('#years .as-chip.off').forEach((x) => x.classList.remove('off')));
  renderTop(); renderPairs(); renderSeats(); renderYears();
})();
