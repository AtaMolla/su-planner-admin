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
    if (state.view === 'list') renderList(list); else renderGrid(list);
  }

  $('prog').addEventListener('change', () => { state.prog = $('prog').value; A.save('ov-prog', state.prog); render(); });
  $('slots').addEventListener('change', () => { state.slots = $('slots').checked; A.save('ov-slots', state.slots); render(); });
  $('mirror').addEventListener('change', () => { state.mirror = $('mirror').checked; A.save('ov-mirror', state.mirror); render(); });
  $('q').addEventListener('input', () => { state.q = $('q').value; render(); });
  render();
})();
