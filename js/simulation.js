/* Simulation tab: student profiles (program, year, double major, minors, head count) run through the
   block plans. Every student takes the required courses of their semester and their core electives;
   the page checks that a clash-free week exists for each profile and adds up students per class and hour. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const S = A.S;
  const esc = A.esc;
  const R = S.REQUIREMENTS;
  const ROWS = 11;                                   // block-plan rows 08:40 … 18:40
  const SU_TIMES = /^(HUM 2\d\d|SPS 3\d\d)/;
  const MAX_LEAVES = 20000;                           // section combinations looked at per profile
  const STORE = 'sim-profiles';
  const $ = (id) => document.getElementById(id);

  let local = {};
  try { local = JSON.parse(localStorage.getItem('bp-plans') || '{}'); } catch { local = {}; }
  const PLANS = { ...(window.BLOCK_PLANS || {}), ...local };
  const SPRING = Object.values(window.SU_SCHEDULES || {}).find((d) => d?.term?.endsWith('02')) || window.COURSE_DATA;
  const QUOTA = window.SECTION_QUOTA?.quota || {};

  // ---------- the timetable: every block plan of a term, plus the other term's classes opened again ----------
  function entries(text) {
    return String(text || '').split(/\s*[\/,;]\s*/).map((t) => t.trim().toUpperCase().replace(/\s+/g, ' ')).filter(Boolean)
      .map((t) => {
        const m = t.match(/^([A-Z]+ ?\d+[A-Z]?)(?: ?-([A-Z0-9]+))?(?: (R|L|D|S))?$/);
        return m ? { code: m[1].replace(/^([A-Z]+)(\d)/, '$1 $2'), sec: m[2] || '', type: m[3] || '' } : null;
      }).filter(Boolean);
  }
  // classes[t]: Map "code|sec|type" -> { code, sec, type, slots:Set, firstYear }
  const classes = [new Map(), new Map()];
  for (const [key, plan] of Object.entries(PLANS)) {
    const sem = Number(key.split('|')[1]);
    const t = sem % 2;
    (plan.grid || []).forEach((row, r) => row.forEach((cell, d) => {
      for (const e of entries(cell)) {
        const k = `${e.code}|${e.sec}|${e.type}`;
        let c = classes[t].get(k);
        if (!c) classes[t].set(k, (c = { ...e, key: k, slots: new Set(), firstYear: true }));
        c.slots.add(d * ROWS + r);
        if (sem >= 2) c.firstYear = false;
      }
    }));
  }
  for (const [t, o] of [[0, 1], [1, 0]]) {
    for (const [k, c] of [...classes[t]]) {
      if (c.mirror || c.firstYear || SU_TIMES.test(c.code) || classes[o].has(k)) continue;
      classes[o].set(k, { ...c, mirror: true });
    }
  }
  // byCode[t]: code -> { lec: Map sec -> Set, shared: Set (recitations/labs for every section), groups: Map type -> Map group -> Set }
  const byCode = classes.map((m) => {
    const out = new Map();
    for (const c of m.values()) {
      if (!out.has(c.code)) out.set(c.code, { lec: new Map(), shared: new Set(), groups: new Map(), keys: { shared: [] } });
      const x = out.get(c.code);
      if (!c.type) x.lec.set(c.sec, c.slots);
      else if (c.sec) {
        if (!x.groups.has(c.type)) x.groups.set(c.type, new Map());
        x.groups.get(c.type).set(c.sec, c.slots);
      } else { c.slots.forEach((h) => x.shared.add(h)); x.keys.shared.push(c.key); }
    }
    return out;
  });
  // A course's ways to take it this term: one lecture section and one group of each grouped type
  function optionsOf(t, code) {
    const x = byCode[t].get(code);
    if (!x) return null;
    let list = (x.lec.size ? [...x.lec] : [['', new Set()]]).map(([sec, hrs]) => ({
      keys: [...(x.lec.size ? [`${code}|${sec}|`] : []), ...x.keys.shared], hrs: new Set([...hrs, ...x.shared]),
    }));
    for (const [type, gs] of x.groups) {
      list = list.flatMap((o) => [...gs].map(([g, hrs]) => ({ keys: [...o.keys, `${code}|${g}|${type}`], hrs: new Set([...o.hrs, ...hrs]) })));
    }
    return list;
  }

  // ---------- programs, double majors, minors ----------
  const PROGS = A.PROGRAMS;
  const entryOf = (key) => S.termsFor(key)[0]?.term || '';
  const suggestCache = new Map();
  const suggest = (prog) => {
    if (!suggestCache.has(prog)) suggestCache.set(prog, SUPlan.suggest(prog, entryOf(prog)));
    return suggestCache.get(prog);
  };
  const catsOf = (key) => S.requirementsFor(key, entryOf(key)) || [];
  const requiredOf = (key) => new Set(catsOf(key).filter((c) => S.categoryKind(c) === 'required').flatMap((c) => c.courses));
  const DMS = Object.values(R.doubleMajors).sort((a, b) => a.name.localeCompare(b.name));
  const MINORS = Object.values(R.minors).sort((a, b) => a.name.localeCompare(b.name));
  const dmHome = (dm) => PROGS.find((p) => p.name === R.doubleMajors[dm]?.name)?.id || '';

  // What a profile takes this term: a list of choice groups, each a list of options {keys, hrs, label}
  function demandOf(p, t) {
    const sem = 2 * (p.year - 1) + t;
    const groups = [];
    const notes = [];
    const taken = new Set();
    const add = (code, label) => {
      if (taken.has(code)) return;
      taken.add(code);
      const opts = optionsOf(t, code);
      if (!opts) { notes.push(`${code} has no time in the plans`); return; }
      groups.push({ label, codes: [code], options: opts });
    };
    const plan = suggest(p.prog)[sem] || [];
    for (const code of plan.filter((c) => !SUPlan.isSlot(c))) add(code, code);
    // core electives: n picks; every core course with a time runs this term (both terms, one time)
    const slots = new Map();
    for (const c of plan.filter((c) => SUPlan.isSlot(c))) { const id = SUPlan.slotCatId(c); slots.set(id, (slots.get(id) || 0) + 1); }
    const cores = [];
    for (const [id, n] of slots) {
      const cat = catsOf(p.prog).find((c) => c.id === id);
      if (!cat || S.categoryKind(cat) !== 'core') continue;
      cores.push({ label: `${n} × ${cat.name}`, n, codes: cat.courses.filter((c) => byCode[t].has(c)) });
    }
    // double major: the second program's required courses that its own plan puts in this semester
    if (p.dm) {
      const home = dmHome(p.dm);
      const req = requiredOf(p.dm);
      if (home) for (const code of (suggest(home)[sem] || []).filter((c) => !SUPlan.isSlot(c) && req.has(c))) add(code, `${code} (DM)`);
      else notes.push('double major has no block plans');
    }
    // minors: one required course of each minor a term, any that runs this term
    for (const m of p.minors || []) {
      if (!m) continue;
      const cands = [...requiredOf(m)].filter((c) => !taken.has(c) && byCode[t].has(c));
      if (!cands.length) { notes.push(`${R.minors[m]?.name || m} minor: no required course runs this term`); continue; }
      groups.push({ label: `1 × ${R.minors[m].name} minor`, codes: cands, options: cands.flatMap((c) => optionsOf(t, c)) });
    }
    for (const c of cores) c.codes = c.codes.filter((x) => !taken.has(x));
    return { groups, cores, notes, sem };
  }

  // Every clash-free way through the groups (capped); students spread evenly over them
  function simulate(p, t) {
    const d = demandOf(p, t);
    const tally = new Map();
    let leaves = 0;
    const chosen = [];
    const sampleWeeks = [];
    (function walk(i, used) {
      if (leaves >= MAX_LEAVES) return;
      if (i === d.groups.length) {
        leaves++;
        if (sampleWeeks.length < 300) sampleWeeks.push(new Set(used));
        for (const o of chosen) for (const k of o.keys) tally.set(k, (tally.get(k) || 0) + 1);
        return;
      }
      for (const o of d.groups[i].options) {
        if ([...o.hrs].some((h) => used.has(h))) continue;
        o.hrs.forEach((h) => used.add(h));
        chosen.push(o);
        walk(i + 1, used);
        chosen.pop();
        o.hrs.forEach((h) => used.delete(h));
      }
    })(0, new Set());
    // Core electives: each student's n picks spread evenly over the core courses that fit around a
    // clash-free required week (cores are not checked against each other).
    const coreShare = new Map();                       // class key -> share of the profile's students
    const coreInfo = [];
    if (leaves || !d.groups.length) {
      const weeks = sampleWeeks.length ? sampleWeeks : [new Set()];
      for (const c of d.cores) {
        const fit = c.codes.map((code) => ({ code, opts: optionsOf(t, code).filter((o) => weeks.some((w) => ![...o.hrs].some((h) => w.has(h)))) })).filter((x) => x.opts.length);
        coreInfo.push({ label: c.label, n: c.n, fit: fit.map((x) => x.code), of: c.codes.length });
        for (const x of fit) for (const o of x.opts) for (const k of o.keys) coreShare.set(k, (coreShare.get(k) || 0) + c.n / fit.length / x.opts.length);
      }
    }
    let clash = '';
    if (!leaves && d.groups.length) {
      const overlap = (a, b) => [...a.hrs].some((h) => b.hrs.has(h));
      const pairs = [];
      for (let i = 0; i < d.groups.length; i++) for (let j = i + 1; j < d.groups.length; j++) {
        const gi = d.groups[i].options;
        const gj = d.groups[j].options;
        if (gi.length && gj.length && gi.every((a) => gj.every((b) => overlap(a, b)))) pairs.push(`${d.groups[i].label} and ${d.groups[j].label}`);
      }
      clash = pairs.length ? `${pairs.join(', ')} always meet` : 'no clash-free week';
    }
    return { ...d, leaves, tally, clash, coreShare, coreInfo };
  }

  // ---------- profiles ----------
  const EXAMPLE = [1, 2, 3, 4].map((year) => ({ prog: 'ie', year, dm: '', minors: ['', ''], n: 200 }));
  let profiles;
  try { profiles = JSON.parse(localStorage.getItem(STORE)) || EXAMPLE; } catch { profiles = EXAMPLE; }
  profiles = profiles.map((p) => ({ prog: p.prog || 'ie', year: Number(p.year) || 1, dm: p.dm || '', minors: [p.minors?.[0] || '', p.minors?.[1] || ''], n: Math.max(0, Number(p.n) || 0) }));
  const saveProfiles = () => localStorage.setItem(STORE, JSON.stringify(profiles));
  const state = { term: A.remember('sim-term', 'fall'), q: '' };

  const option = (v, l, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`;
  function renderProfiles(results) {
    let h = '<div class="table-wrap"><table class="data sim-prof"><thead><tr><th>Program</th><th>Year</th><th>Double major</th><th>Minors</th><th>Students</th><th>This term</th><th></th></tr></thead><tbody>';
    profiles.forEach((p, i) => {
      const r = results[i];
      const short = r.coreInfo.filter((c) => c.fit.length < c.n);
      const status = !r.groups.length && !r.coreInfo.length
        ? '<span class="badge plain">no fixed-time courses</span>'
        : r.groups.length && !r.leaves
          ? `<span class="badge bad">Clash</span> <span class="small">${esc(r.clash)}</span>`
          : short.length
            ? `<span class="badge warn">Too few cores fit</span> <span class="small">${esc(short.map((c) => `${c.label}: ${c.fit.length} fit`).join(', '))}</span>`
            : !r.groups.length ? '<span class="badge ok">Fits</span>'
            : r.leaves
          ? `<span class="badge ok">Fits</span> <span class="small muted">${r.leaves >= MAX_LEAVES ? `${MAX_LEAVES}+` : r.leaves} clash-free week${r.leaves === 1 ? '' : 's'}</span>`
          : `<span class="badge bad">Clash</span> <span class="small">${esc(r.clash)}</span>`;
      const takes = r.groups.map((g) => `<span class="chip ${g.label.includes('minor') ? 'free' : 'required'}" title="${esc(g.codes.join(', '))}">${esc(g.label)}</span>`).join(' ')
        + r.coreInfo.map((c) => ` <span class="chip core${c.fit.length < c.n ? ' sim-short' : ''}" title="${esc(`fit around the required week: ${c.fit.join(', ') || 'none'}`)}">${esc(c.label)}: ${c.fit.length} of ${c.of} fit</span>`).join('');
      h += `<tr data-i="${i}">
        <td><select data-f="prog" aria-label="Program">${PROGS.map((x) => option(x.id, `${x.short} – ${x.name}`, p.prog)).join('')}</select></td>
        <td><select data-f="year" aria-label="Year">${[1, 2, 3, 4].map((y) => option(String(y), `Year ${y}`, String(p.year))).join('')}</select></td>
        <td><select data-f="dm" aria-label="Double major">${option('', 'None', p.dm)}${DMS.map((x) => option(x.code, x.name, p.dm)).join('')}</select></td>
        <td class="sim-minors">${[0, 1].map((j) => `<select data-f="minor${j}" aria-label="Minor ${j + 1}">${option('', 'No minor', p.minors[j])}${MINORS.map((x) => option(x.code, x.name, p.minors[j])).join('')}</select>`).join('')}</td>
        <td><input data-f="n" type="number" min="0" step="10" value="${p.n}" aria-label="Students"></td>
        <td class="sim-res">${status}<div class="sim-takes">${takes}</div>${r.notes.length ? `<div class="small muted">${esc(r.notes.join(' · '))}</div>` : ''}</td>
        <td><button type="button" class="sim-del" data-del="${i}" aria-label="Remove profile" title="Remove">×</button></td></tr>`;
    });
    $('profiles').innerHTML = h + '</tbody></table></div>';
  }

  // seats: Fall quota of the SU section with the same name (when SU has that section)
  function seatsOf(c, t) {
    if (t !== 0) return null;
    const co = window.COURSE_DATA.courses.find((x) => x.code === c.code);
    const k = co?.classes.find((x) => x.type === c.type);
    if (!k) return null;
    const s = c.sec ? k.sections.find((x) => x.group === c.sec) : k.sections.length === 1 ? k.sections[0] : null;
    if (s) return QUOTA[s.crn] ?? null;
    if (!c.sec && c.type) return k.sections.reduce((t2, x) => t2 + (QUOTA[x.crn] || 0), 0) || null;   // shared recitations: all groups
    return null;
  }

  function render() {
    const t = state.term === 'spring' ? 1 : 0;
    $('term').innerHTML = [['fall', 'Fall'], ['spring', 'Spring']].map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === state.term}">${l}</button>`).join('');
    const results = profiles.map((p) => simulate(p, t));
    renderProfiles(results);

    // students per class and per hour
    const load = new Map();                          // class key -> { students, by: Map profile label -> n }
    results.forEach((r, i) => {
      const p = profiles[i];
      if ((!r.leaves && r.groups.length) || !p.n) return;
      const who = `${p.prog.toUpperCase()} Y${p.year}${p.dm ? ' +DM' : ''}${p.minors.some(Boolean) ? ' +minor' : ''}`;
      const shares = [...[...r.tally].map(([k, cnt]) => [k, cnt / r.leaves]), ...r.coreShare];
      for (const [k, share] of shares) {
        const n = p.n * share;
        if (!load.has(k)) load.set(k, { students: 0, by: new Map() });
        const x = load.get(k);
        x.students += n;
        x.by.set(who, (x.by.get(who) || 0) + n);
      }
    });
    const hours = new Array(5 * ROWS).fill(0);
    for (const [k, x] of load) for (const h of classes[t].get(k)?.slots || []) hours[h] += x.students;
    const rows = [...load].map(([k, x]) => {
      const c = classes[t].get(k);
      const seats = seatsOf(c, t);
      return { c, students: x.students, by: x.by, seats, over: seats != null && x.students > seats };
    }).sort((a, b) => A.byCode(a.c.code, b.c.code) || a.c.sec.localeCompare(b.c.sec) || a.c.type.localeCompare(b.c.type));

    const total = profiles.reduce((s, p) => s + p.n, 0);
    const fits = results.filter((r, i) => profiles[i].n && ((r.groups.length && !r.leaves) || r.coreInfo.some((c) => c.fit.length < c.n))).length;
    const peak = Math.max(0, ...hours);
    $('tiles').innerHTML = [
      [total, 'students in the profiles'],
      [fits, 'profiles with no clash-free week (or too few cores that fit)', fits ? 'bad-num' : ''],
      [Math.round(peak), 'students in class at the busiest hour'],
      [rows.filter((r) => r.over).length, 'classes with more students than SU\'s Fall seats', rows.some((r) => r.over) ? 'bad-num' : ''],
    ].map(([b, s, cls]) => `<div class="tile"><b${cls ? ` class="${cls}"` : ''}>${esc(String(b))}</b><span>${esc(s)}</span></div>`).join('');

    // hour grid
    let g = `<div class="table-wrap"><table class="sim-heat"><thead><tr><th></th>${A.DAY_NAMES.map((d) => `<th>${esc(d)}</th>`).join('')}</tr></thead><tbody>`;
    for (let r = 0; r < ROWS; r++) {
      g += `<tr><th>${A.rowStart(r)}</th>`;
      for (let d = 0; d < 5; d++) {
        const v = Math.round(hours[d * ROWS + r]);
        g += `<td style="${A.heatStyle(v, peak)}">${v || ''}</td>`;
      }
      g += '</tr>';
    }
    $('heat').innerHTML = g + '</tbody></table></div>' + `<div class="legend-row">${A.rampLegend(Math.round(peak), 'students')}</div>`;

    // class list
    const q = state.q.trim().toUpperCase().replace(/\s+/g, ' ');
    const shown = rows.filter((r) => !q || r.c.code.includes(q));
    const TYPE = { '': 'Lecture', R: 'Recitation', L: 'Lab', D: 'Discussion', S: 'Studio' };
    const slotsText = (c) => A.slotsLabel([...c.slots].map((s) => Math.floor(s / ROWS) * A.ROWS + (s % ROWS)));
    let l = '<div class="table-wrap"><table class="data"><thead><tr><th>Course</th><th>Section</th><th>Type</th><th>Times</th><th>Students</th><th>Fall seats</th><th>From</th></tr></thead><tbody>';
    for (const r of shown) {
      l += `<tr${r.over ? ' class="sim-over"' : ''}><td class="nowrap"><b>${esc(r.c.code)}</b>${r.c.mirror ? ' <span class="badge plain">opened again</span>' : ''}</td><td>${esc(r.c.sec || '–')}</td><td>${esc(TYPE[r.c.type] || r.c.type)}</td>`
        + `<td>${esc(slotsText(r.c))}</td><td class="num"><b>${Math.round(r.students)}</b></td><td class="num">${r.seats ?? '–'}${r.over ? ' <span class="badge bad">over</span>' : ''}</td>`
        + `<td class="small">${[...r.by].map(([w, n]) => `${esc(w)} ${Math.round(n)}`).join(' · ')}</td></tr>`;
    }
    $('classes').innerHTML = l + '</tbody></table></div>' + (shown.length ? '' : '<p class="muted">No classes.</p>');
  }

  // ---------- events ----------
  $('term').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; state.term = b.dataset.v; A.save('sim-term', state.term); render(); });
  $('profiles').addEventListener('change', (ev) => {
    const tr = ev.target.closest('tr[data-i]');
    if (!tr) return;
    const p = profiles[Number(tr.dataset.i)];
    const f = ev.target.dataset.f;
    if (f === 'prog' || f === 'dm') p[f] = ev.target.value;
    else if (f === 'year') p.year = Number(ev.target.value);
    else if (f === 'n') p.n = Math.max(0, Number(ev.target.value) || 0);
    else if (f?.startsWith('minor')) p.minors[Number(f.slice(5))] = ev.target.value;
    saveProfiles();
    render();
  });
  $('profiles').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-del]');
    if (!b) return;
    profiles.splice(Number(b.dataset.del), 1);
    saveProfiles();
    render();
  });
  $('add').addEventListener('click', () => {
    const last = profiles[profiles.length - 1];
    profiles.push(last ? { ...last, minors: [...last.minors] } : { prog: 'ie', year: 1, dm: '', minors: ['', ''], n: 100 });
    saveProfiles();
    render();
  });
  $('example').addEventListener('click', () => {
    if (!confirm('Replace the profiles with the example (IE, 200 students in each year)?')) return;
    profiles = EXAMPLE.map((p) => ({ ...p, minors: [...p.minors] }));
    saveProfiles();
    render();
  });
  $('q').addEventListener('input', () => { state.q = $('q').value; render(); });
  render();
})();
