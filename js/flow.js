/* Flowchart tab, for students: every course of a program from Year 2 to Year 4, placed at the
   earliest term a student can take it. A course with no prerequisites (IE 303) sits in Year 2 Fall; one
   that needs another course sits a term after it, and so on down the waterfall. University courses are
   left out and counted as done in Year 1. A course can always be taken later than where it sits. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const S = A.S;
  const esc = A.esc;
  const R = S.REQUIREMENTS;
  const ROWS = 11;
  const FIRST = 2;                                   // Year 2 Fall
  const LAST = 7;                                    // Year 4 Spring
  const $ = (id) => document.getElementById(id);

  let local = {};
  try { local = JSON.parse(localStorage.getItem('bp-plans') || '{}'); } catch { local = {}; }
  const PLANS = { ...(window.BLOCK_PLANS || {}), ...local };
  const SPRING = Object.values(window.SU_SCHEDULES || {}).find((d) => d?.term?.endsWith('02')) || window.COURSE_DATA;
  const TT = [window.COURSE_DATA, SPRING];

  // Which terms a course runs in: the block plans (required and core courses run in both), else SU's timetable
  const planTerms = new Map();
  for (const [key, plan] of Object.entries(PLANS)) {
    const t = Number(key.split('|')[1]) % 2;
    for (const row of plan.grid || []) for (const cell of row) {
      for (const part of String(cell || '').split(/\s*\/\s*/)) {
        const m = part.trim().match(/^([A-Z]+ \d+[A-Z]?)/);
        if (m) { if (!planTerms.has(m[1])) planTerms.set(m[1], new Set()); planTerms.get(m[1]).add(t); }
      }
    }
  }
  const SU_EVERY = /^(HUM 2\d\d|SPS 3\d\d)/;
  function termsOf(code) {
    const p = planTerms.get(code);
    if (p && !SU_EVERY.test(code)) return new Set([0, 1]);   // placed in a plan: opened in both terms at one time
    const su = new Set([0, 1].filter((t) => TT[t]?.courses.some((c) => S.canonicalCode(c.code) === S.canonicalCode(code))));
    return su.size ? su : new Set([0, 1]);
  }

  const PROGS = A.PROGRAMS;
  const entryOf = (key) => S.termsFor(key)[0]?.term || '';
  const catsOf = (key) => S.requirementsFor(key, entryOf(key)) || [];
  const state = { prog: A.remember('flow-prog', 'ie'), area: A.remember('flow-area', false), focus: '' };
  if (!PROGS.some((p) => p.id === state.prog)) state.prog = 'ie';

  function model() {
    const cats = catsOf(state.prog);
    const kindOf = new Map();
    for (const c of cats) for (const code of c.courses) if (!kindOf.has(code)) kindOf.set(code, S.categoryKind(c));
    const uni = new Set(cats.filter((c) => S.categoryKind(c) === 'university').flatMap((c) => c.courses));
    const plan = SUPlan.suggest(state.prog, entryOf(state.prog));
    const firstYear = new Set(plan.slice(0, 2).flat());
    // the courses on the chart: the suggested plan's set courses from Year 2, the core electives, and (if asked) area electives
    const want = new Map();
    plan.slice(FIRST, 8).flat().filter((c) => !SUPlan.isSlot(c) && !uni.has(c)).forEach((c) => want.set(c, kindOf.get(c) === 'faculty' ? 'required' : (kindOf.get(c) || 'required')));
    for (const c of cats) {
      const k = S.categoryKind(c);
      if (k === 'core' || (k === 'area' && state.area)) c.courses.forEach((code) => { if (!want.has(code) && !uni.has(code)) want.set(code, k); });
    }
    // earliest term: after every prerequisite group's earliest option; University and first-year courses are done in Year 1
    const memo = new Map();
    const done = (code) => uni.has(code) || firstYear.has(code) || /^(MATH|NS|IF|TLL|AL|HIST|SPS|CIP) 1\d\d/.test(code);
    function earliest(code, path = new Set()) {
      if (done(code)) return FIRST - 1;
      if (memo.has(code)) return memo.get(code);
      if (path.has(code)) return FIRST;
      path.add(code);
      let e = FIRST;
      for (const g of SUPlan.prereqOf(code)) e = Math.max(e, Math.min(...g.map((p) => earliest(p, path))) + 1);
      const num = (code.split(' ')[1] || '');
      if (/^49/.test(num)) e = Math.max(e, num.endsWith('2') ? 7 : 6);    // graduation project: Year 4
      const terms = termsOf(code);
      while (e < LAST && !terms.has(e % 2)) e++;
      path.delete(code);
      memo.set(code, e);
      return e;
    }
    const rows = Array.from({ length: LAST - FIRST + 1 }, () => []);
    for (const [code, kind] of want) {
      const e = Math.min(LAST, earliest(code));
      const terms = termsOf(code);
      rows[e - FIRST].push({ code, kind, terms, pre: SUPlan.prereqOf(code) });
    }
    const order = { required: 0, core: 1, area: 2 };
    rows.forEach((r) => r.sort((a, b) => (order[a.kind] ?? 3) - (order[b.kind] ?? 3) || A.byCode(a.code, b.code)));
    return { rows, want, done };
  }

  const kindName = { required: 'Required', core: 'Core elective', area: 'Area elective' };
  function render() {
    $('prog').value = state.prog;
    $('area').checked = state.area;
    const { rows, want, done } = model();
    let total = 0;
    let h = '';
    rows.forEach((list, i) => {
      const sem = FIRST + i;
      total += list.length;
      h += `<section class="fl-step" style="--i:${i}"><div class="fl-head"><b>${esc(SUPlan.semesterTitle(sem))}</b>`
        + `<span class="small muted">${list.length} new · ${total} open to take by now</span></div><div class="fl-row">`;
      for (const c of list) {
        const nm = SUPlan.info(c.code).name;
        const pre = c.pre.length ? `needs ${c.pre.map((g) => g.join(' or ')).join(' and ')}` : 'no prerequisites';
        const when = c.terms.size === 2 ? 'Fall and Spring' : c.terms.has(0) ? 'Fall only' : 'Spring only';
        h += `<div class="fl-box ${esc(c.kind)}" data-code="${esc(c.code)}" tabindex="0" title="${esc(`${c.code} ${nm} · ${kindName[c.kind] || c.kind} · ${pre} · runs ${when}`)}">`
          + `<b>${esc(c.code)}</b><span>${esc(nm)}</span>${c.terms.size === 1 ? `<i>${c.terms.has(0) ? 'Fall' : 'Spring'} only</i>` : ''}</div>`;
      }
      h += '</div></section>';
    });
    $('flow').innerHTML = `<svg id="arrows" aria-hidden="true"></svg>${h}`;
    $('legend').innerHTML = '<span class="fl-key required">Required</span> <span class="fl-key core">Core elective</span>'
      + (state.area ? ' <span class="fl-key area">Area elective</span>' : '')
      + ' <span class="small muted">Arrow = prerequisite (dashed: one of several). Click a course to light up its chain.</span>';
    drawArrows(want, done);
  }

  function drawArrows(want) {
    const root = $('flow');
    const svg = $('arrows');
    const box = root.getBoundingClientRect();
    svg.setAttribute('width', root.scrollWidth);
    svg.setAttribute('height', root.scrollHeight);
    const el = (code) => root.querySelector(`.fl-box[data-code="${CSS.escape(code)}"]`);
    // the chain of the focused course: everything it needs and everything that needs it
    const chain = new Set();
    if (state.focus) {
      const up = (c) => { if (chain.has(c)) return; chain.add(c); SUPlan.prereqOf(c).flat().forEach(up); };
      up(state.focus);
      const down = (c) => { for (const x of want.keys()) if (!chain.has(x) && SUPlan.prereqOf(x).flat().includes(c)) { chain.add(x); down(x); } };
      down(state.focus);
    }
    let p = '<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z"/></marker></defs>';
    for (const code of want.keys()) {
      for (const g of SUPlan.prereqOf(code)) {
        for (const pre of g) {
          const a = el(pre)?.getBoundingClientRect();
          const b = el(code)?.getBoundingClientRect();
          if (!a || !b || a.top >= b.top) continue;
          const x1 = a.left + a.width / 2 - box.left, y1 = a.bottom - box.top;
          const x2 = b.left + b.width / 2 - box.left, y2 = b.top - box.top - 2;
          const on = state.focus && chain.has(code) && chain.has(pre);
          const my = (y1 + y2) / 2;
          p += `<path class="${g.length > 1 ? 'or' : ''}${on ? ' on' : ''}${state.focus && !on ? ' dim' : ''}" d="M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}" marker-end="url(#ah)"/>`;
        }
      }
    }
    svg.innerHTML = p;
    root.querySelectorAll('.fl-box').forEach((b) => {
      b.classList.toggle('focus', b.dataset.code === state.focus);
      b.classList.toggle('faded', !!state.focus && !chain.has(b.dataset.code));
    });
  }

  $('prog').innerHTML = PROGS.map((p) => `<option value="${esc(p.id)}">${esc(p.id.toUpperCase())} – ${esc(p.name)}</option>`).join('');
  $('prog').addEventListener('change', () => { state.prog = $('prog').value; A.save('flow-prog', state.prog); state.focus = ''; render(); });
  $('area').addEventListener('change', () => { state.area = $('area').checked; A.save('flow-area', state.area); render(); });
  const pick = (ev) => {
    const b = ev.target.closest('.fl-box');
    if (!b) return;
    state.focus = state.focus === b.dataset.code ? '' : b.dataset.code;
    render();
    $('flow').querySelector(`.fl-box[data-code="${CSS.escape(b.dataset.code)}"]`)?.focus({ preventScroll: true });
  };
  $('flow').addEventListener('click', pick);
  $('flow').addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(ev); } });
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(render, 120); });
  render();
})();
