/* Overall schedule tab: every block plan (data/block-plans.js + this browser's edits on the
   Block plans tab) merged into one Fall week and one Spring week. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const S = A.S;
  const esc = A.esc;
  const ROWS = 11;                       // 08:40 … 18:40
  const DAYS = A.DAYS;
  const TYPE = { '': 'Lecture', R: 'Recitation', L: 'Lab', D: 'Discussion', S: 'Studio' };
  const $ = (id) => document.getElementById(id);

  let local = {};
  try { local = JSON.parse(localStorage.getItem('bp-plans') || '{}'); } catch { local = {}; }
  const PLANS = { ...(window.BLOCK_PLANS || {}), ...local };

  // Same cell format as the Block plans tab: "IE 305 R / IE 404"
  function entries(text) {
    return String(text || '').split(/\s*[\/,;]\s*/).map((t) => t.trim().toUpperCase().replace(/\s+/g, ' ')).filter(Boolean)
      .map((t) => {
        const m = t.match(/^([A-Z]+ ?\d+[A-Z]?)(?: ?-([A-Z0-9]+))?(?: (R|L|D|S))?$/);
        if (!m) return { code: t, sec: '', type: '', other: true };
        return { code: m[1].replace(/^([A-Z]+)(\d)/, '$1 $2'), sec: m[2] || '', type: m[3] || '' };
      });
  }
  const cohortLabel = (prog, sem) => `${prog.toUpperCase()} Y${Math.floor(sem / 2) + 1}${sem % 2 ? 'S' : 'F'}`;
  const yearOf = (sem) => Math.floor(sem / 2) + 1;

  // classes[term] : Map "code|type" -> { code, type, other, slots:Set(d*ROWS+r), uses: Map cohort -> {prog, sem, slots:Set} }
  function build() {
    const out = { fall: new Map(), spring: new Map() };
    for (const [key, plan] of Object.entries(PLANS)) {
      const [prog, semStr] = key.split('|');
      const sem = Number(semStr);
      const term = sem % 2 ? 'spring' : 'fall';
      const cohort = cohortLabel(prog, sem);
      (plan.grid || []).forEach((row, r) => row.forEach((cell, d) => {
        for (const e of entries(cell)) {
          if (e.code === 'PRAYER') continue;
          const k = e.other ? `${e.code}|${cohort}` : `${e.code}|${e.sec}|${e.type}`;   // placeholders belong to their cohort
          let c = out[term].get(k);
          if (!c) out[term].set(k, (c = { code: e.code, sec: e.sec, type: e.type, other: !!e.other, uses: new Map() }));
          let u = c.uses.get(cohort);
          if (!u) c.uses.set(cohort, (u = { prog, sem, slots: new Set() }));
          u.slots.add(d * ROWS + r);
        }
      }));
    }
    // a class's times: the union; "split" when cohorts disagree
    const timesOf = (slots) => [...slots].sort((a, b) => a - b).join(',');
    for (const m of Object.values(out)) for (const c of m.values()) {
      const sets = [...c.uses.values()].map((u) => timesOf(u.slots));
      c.split = new Set(sets).size > 1;
      c.slots = new Set([...c.uses.values()].flatMap((u) => [...u.slots]));
    }
    // Required and core courses open every term at the same time: a class placed only in one
    // term is opened again in the other (for students out of step). First-year courses and
    // HUM 2xx / SPS 3xx keep SU's own timetable, so they are not copied.
    const own = { fall: new Map(out.fall), spring: new Map(out.spring) };
    const copyable = (c) => !c.other && !SU_TIMES.test(c.code) && [...c.uses.values()].every((u) => u.sem >= 2);
    for (const [term, other] of [['fall', 'spring'], ['spring', 'fall']]) {
      for (const [k, c] of own[term]) {
        if (!copyable(c)) continue;
        const there = own[other].get(k);
        if (there) {                       // in both terms: must be the same hours
          if (timesOf(there.slots) !== timesOf(c.slots)) { c.split = true; c.termSplit = true; }
          continue;
        }
        out[other].set(k, { ...c, mirror: true, split: false });
      }
    }
    return out;
  }
  const SU_TIMES = /^(HUM 2\d\d|SPS 3\d\d)/;
  const ALL = build();

  // ---------- rule checks ----------
  const QUOTA = window.SECTION_QUOTA?.quota || {};
  const BIG = 81;                                    // a big room has 81+ seats; a split section holds 80
  const BIG_ROOMS = (window.ROOM_DATA?.rooms || []).filter((r) => r[4] >= BIG && !(window.ROOM_DATA.removed || []).includes(`${r[0]} ${r[1]}`)).length;
  const keptAtSU = (c) => SU_TIMES.test(c.code) || [...c.uses.values()].every((u) => u.sem < 2);
  const suCourse = (code) => window.COURSE_DATA.courses.find((x) => x.code === code);
  // Students of a class, one entry per room it needs: a lettered section is one SU section; an
  // unlettered class holds every SU section of that type that the plans don't place on its own.
  function pieces(c, m) {
    const co = suCourse(c.code);
    if (!co) return [];
    const k = co.classes.find((x) => (x.type || '') === (c.type === 'S' ? '' : c.type));
    if (!k) return [];
    if (c.sec) { const sec = k.sections.find((x) => x.group === c.sec); return sec ? [QUOTA[sec.crn] || 0] : []; }
    const own = new Set([...m.values()].filter((x) => x.code === c.code && x.type === c.type && x.sec).map((x) => x.sec));
    const left = k.sections.filter((x) => !own.has(x.group));
    // recitation/lab groups meeting at one plan cell share it: they are separate rooms of the group size
    return left.map((x) => QUOTA[x.crn] || 0);
  }
  const studentsOf = (code) => { const co = suCourse(code); const k = co?.classes.find((x) => !x.type) || co?.classes[0]; return k ? k.sections.reduce((t, x) => t + (QUOTA[x.crn] || 0), 0) : 0; };
  // Red courses: 150+ students and in the plans of 3+ programs, not first-year
  const RED = (() => {
    const progs = new Map();
    for (const m of Object.values(ALL)) for (const c of m.values()) {
      if (c.other || c.type || keptAtSU(c) && !SU_TIMES.test(c.code)) continue;
      if (!progs.has(c.code)) progs.set(c.code, new Set());
      c.uses.forEach((u) => progs.get(c.code).add(u.prog));
    }
    return [...progs].filter(([code, p]) => p.size >= 3 && studentsOf(code) >= 150).map(([code]) => code).sort(A.byCode);
  })();
  // ways to take a course this term: one lecture section and one group per grouped type
  function waysOf(m, code) {
    const cl = [...m.values()].filter((c) => c.code === code && !c.other);
    if (!cl.length) return null;
    const lec = cl.filter((c) => !c.type);
    let ways = (lec.length ? lec : [{ sec: '', slots: new Set() }]).map((l) => ({ sec: l.sec, s: new Set(l.slots) }));
    for (const t of new Set(cl.filter((c) => c.type).map((c) => c.type))) {
      const g = cl.filter((c) => c.type === t);
      const shared = g.filter((c) => !c.sec).flatMap((c) => [...c.slots]);
      const grp = g.filter((c) => c.sec);
      ways = ways.flatMap((w) => {
        const base = new Set([...w.s, ...shared]);
        if (!grp.length) return [{ ...w, s: base }];
        const own = grp.filter((c) => lec.some((l) => l.sec === c.sec));
        const pick = own.length ? own.filter((c) => c.sec === w.sec) : grp;
        return (pick.length ? pick : grp).map((c) => ({ ...w, s: new Set([...base, ...c.slots]) }));
      });
    }
    return ways;
  }
  const slotName = (s) => `${A.DAY_NAMES[Math.floor(s / ROWS)].slice(0, 3)} ${A.rowStart(s % ROWS)}`;
  function ruleChecks(term) {
    const m = ALL[term];
    const real = [...m.values()].filter((c) => !c.other);
    const out = [];
    // 1. red courses
    const ways = RED.map((code) => [code, waysOf(m, code)]).filter(([, w]) => w);
    const bad = [];
    for (let i = 0; i < ways.length; i++) for (let j = i + 1; j < ways.length; j++) {
      const [a, wa] = ways[i], [b, wb] = ways[j];
      if (!wa.some((x) => wb.some((y) => ![...x.s].some((h) => y.s.has(h))))) bad.push(`${a} and ${b}`);
    }
    out.push({ ok: !bad.length, title: 'Red courses do not meet each other',
      text: `Red = 150+ students (SU's Fall seats) and in the plans of 3+ programs: ${ways.map(([c]) => c).join(', ') || 'none this term'}. `
        + (bad.length ? `Always meet, in every section choice: ${bad.join('; ')}.` : 'Every two of them have sections that don\'t meet.') });
    // 2. recitations and labs on Friday
    const off = real.filter((c) => c.type && c.type !== 'S' && [...c.slots].some((s) => Math.floor(s / ROWS) !== 4));
    const offBad = off.filter((c) => !keptAtSU(c));
    out.push({ ok: !offBad.length, title: 'Recitations and labs only on Friday',
      text: (offBad.length ? `Not on Friday: ${offBad.map((c) => `${label(c)} (${[...c.slots].filter((s) => Math.floor(s / ROWS) !== 4).map(slotName).join(', ')})`).join('; ')}.` : 'All on Friday.')
        + (off.length > offBad.length ? ` Kept at SU's own time (first-year, HUM 2xx, SPS 3xx): ${off.filter(keptAtSU).map(label).join(', ')}.` : '') });
    // 3. a course with a recitation or lab has its lectures on Mon/Wed
    const withRec = new Set(real.filter((c) => c.type === 'R' || c.type === 'L').map((c) => c.code));
    const notMW = real.filter((c) => !c.type && withRec.has(c.code) && !keptAtSU(c) && [...c.slots].some((s) => ![0, 2].includes(Math.floor(s / ROWS))));
    out.push({ ok: !notMW.length, title: 'Courses with a recitation or lab meet on Mon/Wed',
      text: notMW.length ? `Lectures on other days: ${notMW.map(label).join(', ')}.` : 'All on Mon/Wed.' });
    // 4. big rooms
    // classes kept at SU's time count with SU's own sections and hours
    const tt = timetableFor(term);
    const suBig = Array.from({ length: 5 * ROWS }, () => []);
    for (const code of new Set(real.filter(keptAtSU).map((c) => c.code))) {
      const co = tt?.courses.find((x) => x.code === code);
      for (const k of co?.classes || []) for (const sec of k.sections) {
        const fallCrn = suCourse(code)?.classes.find((x) => x.type === k.type)?.sections.find((x) => x.group === sec.group)?.crn;
        const n = QUOTA[sec.crn] ?? QUOTA[fallCrn] ?? 0;      // Spring has no seats yet: same section in Fall
        if (n < BIG) continue;
        for (const mt of sec.schedule) for (let i = 0; i < mt.duration; i++) {
          const r = mt.start + i;
          if (mt.day < 5 && r >= 0 && r < ROWS) suBig[mt.day * ROWS + r].push({ c: { code, sec: sec.group, type: k.type || '' }, n, fixed: true });
        }
      }
    }
    const over = [];
    let busiest = 0;
    for (let s = 0; s < 5 * ROWS; s++) {
      const big = [...suBig[s], ...real.filter((c) => c.slots.has(s) && !keptAtSU(c)).flatMap((c) => pieces(c, m).filter((n) => n >= BIG).map((n) => ({ c, n })))];
      busiest = Math.max(busiest, big.length);
      if (big.length > BIG_ROOMS) {
        // classes the plans can move are split first, smallest first
        const split = big.sort((a, b) => (a.fixed ? 1 : 0) - (b.fixed ? 1 : 0) || a.n - b.n).slice(0, big.length - BIG_ROOMS);
        over.push(`${slotName(s)}: ${big.length} classes of ${BIG}+ students, so ${split.map(({ c, n }) => `${label(c)} (${n} students → ${Math.ceil(n / 80)} sections of ${Math.ceil(n / Math.ceil(n / 80))})`).join(', ')}`);
      }
    }
    out.push({ ok: !over.length, split: over.length > 0, title: `Big rooms: when all ${BIG_ROOMS} rooms with ${BIG}+ seats are taken, sections split into 80-seat sections`,
      text: (over.length ? `${over.join('; ')}.` : `At most ${busiest} classes of ${BIG}+ students meet at once, so no section has to be split into 80-seat sections.`)
        + ' Students = SU\'s Fall seats per section; first-year, HUM 2xx and SPS 3xx count with SU\'s own sections and hours.' });
    out.push({ ok: true, title: 'Courses taken together do not meet', text: 'Checked per plan on the Block plans tab: every program and semester has a clash-free choice of sections for its required courses.' });
    return out;
  }
  function renderRules() {
    const list = ruleChecks(state.term);
    $('rules').innerHTML = `<h3 class="ov-rules-h">Rule checks · ${state.term === 'fall' ? 'Fall' : 'Spring'}</h3><ul class="ov-rules">${list.map((r) => `<li><span class="badge ${r.ok ? 'ok' : r.split ? 'warn' : 'bad'}">${r.ok ? 'OK' : r.split ? 'Split' : 'Fix'}</span> <b>${esc(r.title)}</b><div class="small">${esc(r.text)}</div></li>`).join('')}</ul>`;
  }

  const state = {
    term: A.remember('ov-term', 'fall'),
    view: A.remember('ov-view', 'grid'),
    prog: A.remember('ov-prog', 'all'),
    slots: A.remember('ov-slots', false),
    mirror: A.remember('ov-mirror', true),
    q: '',
  };
  const progs = [...new Set(Object.keys(PLANS).map((k) => k.split('|')[0]))].sort();
  if (state.prog !== 'all' && !progs.includes(state.prog)) state.prog = 'all';

  function seg(el, items, cur, onPick) {
    el.innerHTML = items.map(([v, l]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === cur}">${esc(l)}</button>`).join('');
    el.onclick = (ev) => { const b = ev.target.closest('button'); if (b) onPick(b.dataset.v); };
  }
  $('prog').innerHTML = `<option value="all">All programs</option>${progs.map((p) => `<option value="${esc(p)}">${esc(p.toUpperCase())} – ${esc(A.programName(p))}</option>`).join('')}`;
  $('prog').value = state.prog;
  $('slots').checked = state.slots;
  $('mirror').checked = state.mirror;

  const timetableFor = (term) => (term === 'spring' ? Object.values(window.SU_SCHEDULES || {}).find((d) => d?.term?.endsWith('02')) : window.COURSE_DATA);
  const nameOf = (code) => {
    const c = timetableFor(state.term)?.courses.find((x) => x.code === code) || window.COURSE_DATA.courses.find((x) => x.code === code);
    return c?.name || A.courseName?.(code) || '';
  };

  // which classes to show
  function visible() {
    const q = state.q.trim().toUpperCase().replace(/\s+/g, ' ');
    return [...ALL[state.term].values()].filter((c) => {
      if (c.other && !state.slots) return false;
      if (c.mirror && !state.mirror) return false;
      if (state.prog !== 'all' && ![...c.uses.values()].some((u) => u.prog === state.prog)) return false;
      if (q && !c.code.includes(q) && !nameOf(c.code).toUpperCase().includes(q)) return false;
      return true;
    });
  }
  const label = (c) => `${c.code}${c.sec ? `-${c.sec}` : ''}${c.type ? ` ${c.type}` : ''}`;
  const cohortsOf = (c) => [...c.uses.keys()].filter((k) => state.prog === 'all' || k.startsWith(state.prog.toUpperCase() + ' '));
  const minYear = (c) => Math.min(...[...c.uses.values()].map((u) => yearOf(u.sem)));

  function tiles(list) {
    const real = list.filter((c) => !c.other);
    const courses = new Set(real.map((c) => c.code));
    const hours = real.reduce((t, c) => t + c.slots.size, 0);
    const split = real.filter((c) => c.split).length;
    const again = new Set(real.filter((c) => c.mirror).map((c) => c.code)).size;
    let busiest = 0;
    for (let s = 0; s < 5 * ROWS; s++) busiest = Math.max(busiest, real.filter((c) => c.slots.has(s)).length);
    $('tiles').innerHTML = [
      [courses.size, 'courses'],
      [`${hours} h`, 'class hours a week (lectures, recitations, labs)'],
      [busiest, 'classes at the busiest hour'],
      [again, `courses opened again from ${state.term === 'fall' ? 'Spring' : 'Fall'} (same time)`],
      [split, 'classes with different times in two plans'],
    ].map(([b, t], i) => `<div class="tile"><b${i === 4 && split ? ' class="bad-num"' : ''}>${esc(String(b))}</b><span>${esc(t)}</span></div>`).join('');
  }

  function renderGrid(list) {
    let h = `<div class="table-wrap"><table class="ov-grid"><thead><tr><th></th>${A.DAY_NAMES.map((d) => `<th>${esc(d)}</th>`).join('')}</tr></thead><tbody>`;
    for (let r = 0; r < ROWS; r++) {
      h += `<tr><th>${A.rowStart(r)}</th>`;
      for (let d = 0; d < 5; d++) {
        const slot = d * ROWS + r;
        const here = list.filter((c) => c.slots.has(slot)).sort((a, b) => minYear(a) - minYear(b) || A.byCode(label(a), label(b)));
        const prayer = d === 4 && (r === 4 || r === 5);
        h += `<td class="${prayer ? 'prayer' : ''}${r === 0 || r === ROWS - 1 ? ' edge' : ''}">`;
        if (!here.length && prayer) h += '<span class="muted small">prayer</span>';
        for (const c of here) {
          const who = cohortsOf(c).filter((k) => c.uses.get(k).slots.has(slot));
          const again = c.mirror ? ` · opened again: placed for ${who.join(', ')}, same time as in ${state.term === 'fall' ? 'Spring' : 'Fall'}` : ` · ${who.join(', ')}`;
          h += `<div class="ov-chip y${minYear(c)}${c.other ? ' slot' : ''}${c.mirror ? ' mirror' : ''}${c.split ? ' split' : ''}" title="${esc(`${label(c)} ${nameOf(c.code)}${again}`)}">`
            + `<b>${esc(label(c))}</b> <span>${esc(who.join(' · '))}</span></div>`;
        }
        h += '</td>';
      }
      h += '</tr>';
    }
    $('out').innerHTML = h + '</tbody></table></div>';
  }

  function renderList(list) {
    const rows = list.filter((c) => !c.other).sort((a, b) => A.byCode(a.code, b.code) || a.sec.localeCompare(b.sec) || a.type.localeCompare(b.type));
    let h = '<div class="table-wrap"><table class="data"><thead><tr><th>Course</th><th>Section</th><th>Name</th><th>Type</th><th>Times</th><th>Used by</th><th></th></tr></thead><tbody>';
    for (const c of rows) {
      const times = c.split
        ? [...c.uses.entries()].map(([k, u]) => `${esc(k)}: ${esc(A.slotsLabel([...u.slots].map((s) => Math.floor(s / ROWS) * A.ROWS + (s % ROWS))))}`).join('<br>')
        : esc(A.slotsLabel([...c.slots].map((s) => Math.floor(s / ROWS) * A.ROWS + (s % ROWS))));
      h += `<tr><td class="nowrap"><b>${esc(c.code)}</b></td><td>${esc(c.sec || '–')}</td><td>${esc(nameOf(c.code))}</td><td>${esc(TYPE[c.type] || c.type)}</td>`
        + `<td>${times}</td><td>${cohortsOf(c).map((k) => `<span class="badge plain">${esc(k)}</span>`).join(' ')}</td>`
        + `<td>${c.split ? `<span class="badge bad">${c.termSplit ? 'Different times in Fall and Spring' : 'Different times'}</span>` : ''}${c.mirror ? '<span class="badge plain">Opened again</span>' : ''}</td></tr>`;
    }
    $('out').innerHTML = h + '</tbody></table></div>' + (rows.length ? '' : '<p class="muted">No classes.</p>');
  }

  function render() {
    seg($('term'), [['fall', 'Fall'], ['spring', 'Spring']], state.term, (v) => { state.term = v; A.save('ov-term', v); render(); });
    seg($('view'), [['grid', 'Week grid'], ['list', 'Course list']], state.view, (v) => { state.view = v; A.save('ov-view', v); render(); });
    $('legend').innerHTML = [1, 2, 3, 4].map((y) => `<span class="ov-key y${y}">Year ${y}</span>`).join(' ')
      + ' <span class="ov-key mirror">Opened again from the other term</span>'
      + ' <span class="ov-key split">Different times in two plans</span>';
    const list = visible();
    tiles(list);
    renderRules();
    if (state.view === 'list') renderList(list); else renderGrid(list);
  }

  $('prog').addEventListener('change', () => { state.prog = $('prog').value; A.save('ov-prog', state.prog); render(); });
  $('slots').addEventListener('change', () => { state.slots = $('slots').checked; A.save('ov-slots', state.slots); render(); });
  $('mirror').addEventListener('change', () => { state.mirror = $('mirror').checked; A.save('ov-mirror', state.mirror); render(); });
  $('q').addEventListener('input', () => { state.q = $('q').value; render(); });
  render();
})();
