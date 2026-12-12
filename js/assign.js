/* Assignment tab: a draft timetable for a program's required courses (data/draft-ie.js) next to the
   times in the block plans today. Two courses a student could take in the same term (neither is needed
   before the other, as on the Flowchart) must have sections that don't meet. Read only. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const esc = A.esc;
  const ROWS = 11;                                   // 08:40 ... 18:40
  const DAY = 'MTWRF';
  const TYPE = { R: 'Recitation', L: 'Lab' };
  const EXAMPLE = ['DSA 201', 'ENS 209', 'IE 303', 'MATH 203', 'PHYS 113'];
  const $ = (id) => document.getElementById(id);
  const DRAFT = window.DRAFT_ASSIGNMENT.ie;
  const CODES = DRAFT.map((c) => c.code);

  const slots = (text) => text.split(',').map((x) => DAY.indexOf(x[0]) * ROWS + Number(x.slice(1)) - 8);
  const sorted = (hrs) => [...hrs].sort((a, b) => a - b);
  const label = (hrs) => A.slotsLabel(sorted(hrs).map((s) => Math.floor(s / ROWS) * A.ROWS + (s % ROWS)));
  const keyOf = (hrs) => sorted(hrs).join(',');

  // Both timetables in one shape: code -> { lec: [{ sec, hrs }], grp: [{ type, hrs }] }
  const draft = new Map(DRAFT.map((c) => [c.code, {
    lec: Object.entries(c.lec).map(([sec, t]) => ({ sec, hrs: slots(t) })),
    grp: (c.grp || []).map((t) => ({ type: c.type, hrs: slots(t) })),
  }]));
  function fromPlans() {
    let local = {};
    try { local = JSON.parse(localStorage.getItem('bp-plans') || '{}'); } catch { local = {}; }
    const found = new Map();
    for (const plan of Object.values({ ...window.BLOCK_PLANS, ...local })) {
      (plan.grid || []).forEach((row, r) => row.forEach((cell, d) => {
        for (const part of String(cell || '').split(/\s*\/\s*/)) {
          const m = part.trim().match(/^([A-Z]+ \d+[A-Z]?)(?: ?-([A-Z0-9]+))?(?: (R|L|D|S))?$/);
          if (!m || !CODES.includes(m[1])) continue;
          const k = `${m[1]}|${m[2] || ''}|${m[3] || ''}`;
          if (!found.has(k)) found.set(k, new Set());
          found.get(k).add(d * ROWS + r);
        }
      }));
    }
    const out = new Map(CODES.map((c) => [c, { lec: [], grp: [] }]));
    for (const [k, hrs] of [...found].sort((a, b) => a[0].localeCompare(b[0]))) {
      const [code, sec, type] = k.split('|');
      if (type) out.get(code).grp.push({ type, hrs: sorted(hrs) }); else out.get(code).lec.push({ sec, hrs: sorted(hrs) });
    }
    return out;
  }
  const TABLES = { draft, now: fromPlans() };

  // ---------- which courses can be taken in the same term ----------
  const before = new Map();                          // code -> everything needed before it
  function needs(code, seen = new Set()) {
    for (const p of SUPlan.prereqOf(code).flat()) if (!seen.has(p)) { seen.add(p); needs(p, seen); }
    return seen;
  }
  CODES.forEach((c) => before.set(c, needs(c)));
  const together = (a, b) => !before.get(a).has(b) && !before.get(b).has(a);
  const PAIRS = [];
  CODES.forEach((a, i) => CODES.slice(i + 1).forEach((b) => { if (together(a, b)) PAIRS.push([a, b]); }));

  function waysOf(table, code) {
    const c = table.get(code);
    const lec = c.lec.length ? c.lec : [{ sec: '', hrs: [] }];
    const grp = c.grp.length ? c.grp : [null];
    return lec.flatMap((l) => grp.filter((g) => !g || !g.hrs.some((h) => l.hrs.includes(h))).map((g) => ({ code, l, g, hrs: [...l.hrs, ...(g ? g.hrs : [])] })));
  }
  // one clash-free week holding all the courses, or null
  function week(table, codes) {
    const opts = codes.map((c) => waysOf(table, c));
    const go = (i, used) => {
      if (i === opts.length) return [];
      for (const w of opts[i]) {
        if (w.hrs.some((h) => used.has(h))) continue;
        const rest = go(i + 1, new Set([...used, ...w.hrs]));
        if (rest) return [w, ...rest];
      }
      return null;
    };
    return go(0, new Set());
  }
  const badPairs = (table) => PAIRS.filter((p) => !week(table, p));

  // ---------- page ----------
  const state = { table: 'draft', pick: new Set(EXAMPLE) };
  const isNew = (code, kind, o) => !TABLES.now.get(code)[kind].some((x) => keyOf(x.hrs) === keyOf(o.hrs));
  const mark = (code, kind, o) => (state.table === 'draft' && isNew(code, kind, o) ? ' <span class="badge warn">New</span>' : '');

  function renderTiles() {
    const bad = { now: badPairs(TABLES.now), draft: badPairs(TABLES.draft) };
    $('tiles').innerHTML = [[bad.now.length, 'pairs always meet in the block plans today'], [bad.draft.length, 'pairs always meet in the draft']]
      .map(([n, t]) => `<div class="tile"><b${n ? ' class="bad-num"' : ''}>${n} <small class="muted">of ${PAIRS.length}</small></b><span>${esc(t)}</span></div>`).join('');
    const list = bad[state.table];
    $('bad').textContent = list.length ? `Always meet: ${list.map((p) => p.join(' and ')).join('; ')}.` : 'Every two courses a student could take together have times that don’t meet.';
  }
  function renderTable() {
    const table = TABLES[state.table];
    $('table').innerHTML = `<div class="table-wrap"><table class="data"><thead><tr><th>Course</th><th>Lecture</th><th>Recitation or lab (one of these)</th></tr></thead><tbody>${CODES.map((code) => {
      const c = table.get(code);
      return `<tr><td><b>${esc(code)}</b><div class="small muted">${esc(SUPlan.info(code).name)}</div></td>`
        + `<td>${c.lec.map((l) => `<div>${l.sec ? `<b>${esc(l.sec)}</b> ` : ''}${esc(label(l.hrs))}${mark(code, 'lec', l)}</div>`).join('') || '–'}</td>`
        + `<td>${c.grp.map((g) => `<div>${esc(TYPE[g.type] || g.type)}: ${esc(label(g.hrs))}${mark(code, 'grp', g)}</div>`).join('') || '–'}</td></tr>`;
    }).join('')}</tbody></table></div>`;
  }
  function grid(cellOf) {
    let h = `<div class="table-wrap"><table class="as-grid"><thead><tr><th></th>${A.DAY_NAMES.map((d) => `<th>${esc(d)}</th>`).join('')}</tr></thead><tbody>`;
    for (let r = 0; r < ROWS; r++) {
      h += `<tr><th>${A.rowStart(r)}</th>`;
      for (let d = 0; d < 5; d++) h += `<td>${cellOf(d * ROWS + r) || (d === 4 && (r === 4 || r === 5) ? '<span class="muted small">prayer</span>' : '')}</td>`;
      h += '</tr>';
    }
    return `${h}</tbody></table></div>`;
  }
  const chip = (code, sec, type) => `<div class="as-chip${type ? ' part' : ''}">${esc(code)}${sec ? `-${esc(sec)}` : ''}${type ? ` ${esc((TYPE[type] || type).toLowerCase())}` : ''}</div>`;
  function renderAll() {
    const table = TABLES[state.table];
    $('all').innerHTML = grid((s) => CODES.map((code) => {
      const c = table.get(code);
      return c.lec.filter((l) => l.hrs.includes(s)).map((l) => chip(code, l.sec, '')).join('') + c.grp.filter((g) => g.hrs.includes(s)).map((g) => chip(code, '', g.type)).join('');
    }).join(''));
  }
  function renderStudent() {
    $('pick').innerHTML = CODES.map((c) => `<label class="check"><input type="checkbox" value="${esc(c)}"${state.pick.has(c) ? ' checked' : ''}> ${esc(c)}</label>`).join('');
    const codes = CODES.filter((c) => state.pick.has(c));
    const order = [];
    const meet = [];
    codes.forEach((a, i) => codes.slice(i + 1).forEach((b) => {
      if (!together(a, b)) order.push(before.get(b).has(a) ? `${a} comes before ${b}` : `${b} comes before ${a}`);
      else if (!week(TABLES[state.table], [a, b])) meet.push(`${a} and ${b}`);
    }));
    const w = order.length ? null : week(TABLES[state.table], codes);
    const msg = !codes.length ? ['plain', 'Pick courses', '']
      : order.length ? ['plain', 'Not in the same term', `${order.join('; ')}.`]
        : w ? ['ok', 'Fits', `${codes.length} course${codes.length === 1 ? '' : 's'} in one week without a clash.`]
          : ['bad', 'Clash', meet.length ? `${meet.join('; ')} always meet.` : 'Each two of them fit, but not all of them in one week.'];
    $('answer').innerHTML = `<span class="badge ${msg[0]}">${esc(msg[1])}</span> ${esc(msg[2])}`;
    $('student').innerHTML = grid((s) => (w || []).filter((x) => x.hrs.includes(s)).map((x) => (x.l.hrs.includes(s) ? chip(x.code, x.l.sec, '') : chip(x.code, '', x.g.type))).join(''));
  }
  function render() {
    $('view').innerHTML = [['draft', 'Draft'], ['now', 'Block plans today']].map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === state.table}">${l}</button>`).join('');
    renderTiles(); renderStudent(); renderTable(); renderAll();
  }
  $('view').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) { state.table = b.dataset.v; render(); $('view').querySelector(`[data-v="${state.table}"]`).focus(); } });
  $('pick').addEventListener('change', (ev) => {
    const c = ev.target.value;
    if (ev.target.checked) state.pick.add(c); else state.pick.delete(c);
    renderStudent();
    $('pick').querySelector(`input[value="${c}"]`).focus();
  });
  render();
})();
