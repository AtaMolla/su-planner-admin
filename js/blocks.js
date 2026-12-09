/* Block plans tab: an editable week grid per program and suggested-plan semester.
   Saved plans come from data/block-plans.js; edits are kept in localStorage. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const S = A.S;
  const esc = A.esc;
  const ROWS = 11;                       // 08:40 … 18:40
  const DAYS = A.DAY_NAMES;
  const BLOCKED = new Set(['PRAYER']);   // text that marks a cell as not usable
  // University courses that keep this year's SU times and sections (the user's rule): no block rules for them
  const SU_TIMES = (code) => /^(HUM 2\d\d|SPS 3\d\d)/.test(code);
  const FILE = window.BLOCK_PLANS || {};
  const STORE = 'bp-plans';

  const $ = (id) => document.getElementById(id);
  let local = {};
  try { local = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { local = {}; }
  const saveLocal = () => localStorage.setItem(STORE, JSON.stringify(local));

  const state = {
    prog: A.remember('bp-prog', 'ie'),
    sem: Number(A.remember('bp-sem', '4')),
    entry: A.remember('bp-entry', ''),
  };
  const key = () => `${state.prog}|${state.sem}`;
  const emptyGrid = () => Array.from({ length: ROWS }, () => Array(5).fill(''));
  const plan = () => local[key()] || FILE[key()] || { grid: emptyGrid(), note: '' };
  function setPlan(p) { local[key()] = p; saveLocal(); }

  // ---------- pickers ----------
  $('prog').innerHTML = A.PROGRAMS.map((p) => `<option value="${esc(p.id)}">${esc(p.short)} – ${esc(p.name)}</option>`).join('');
  $('sem').innerHTML = Array.from({ length: 8 }, (_, i) => `<option value="${i}">${esc(SUPlan.semesterTitle(i))}</option>`).join('');
  function fillEntries() {
    const terms = S.termsFor(state.prog).map((t) => t.term);
    if (!terms.includes(state.entry)) state.entry = terms[0] || '';
    $('entry').innerHTML = terms.map((t) => `<option value="${t}">Curriculum ${esc(A.entryLabel(t))}</option>`).join('');
    $('entry').value = state.entry;
  }
  if (!A.PROGRAMS.some((p) => p.id === state.prog)) state.prog = A.PROGRAMS[0].id;
  $('prog').value = state.prog;
  $('sem').value = String(state.sem);
  fillEntries();

  // ---------- course facts ----------
  // Fall semesters (even index) use the Fall timetable, Spring ones the Spring timetable.
  const SPRING = Object.values(window.SU_SCHEDULES || {}).find((d) => d?.term?.endsWith('02')) || window.COURSE_DATA;
  const timetable = () => (state.sem % 2 ? SPRING : window.COURSE_DATA);
  const seasonName = () => (state.sem % 2 ? 'Spring' : 'Fall');
  const otherTimetable = () => (state.sem % 2 ? window.COURSE_DATA : SPRING);
  // Required and core courses run in both terms at one time: a course SU teaches only in the other
  // term uses that term's hours.
  const find = (tt, code) => tt.courses.find((c) => S.canonicalCode(c.code) === S.canonicalCode(code));
  const course = (code) => find(timetable(), code) || find(otherTimetable(), code);
  // Courses written in any block plan (either term)
  const anyPlan = () => {
    const out = new Set();
    for (const p of Object.values({ ...FILE, ...local })) for (const row of p.grid || []) for (const cell of row) for (const e of entries(cell)) if (!e.other) out.add(e.code);
    return out;
  };
  // Hours per week in SU's timetable by class type ('' lecture, R, L, …), from each type's first section.
  function hoursOf(code) {
    const c = course(code);
    if (!c) return null;
    const out = {};
    for (const k of c.classes) {
      const s = k.sections[0];
      if (s) out[k.type] = s.schedule.reduce((t, m) => t + Math.max(0, m.duration || 0), 0);
    }
    return out;
  }
  function kindOf(code) {
    let best = null;
    for (const cat of S.requirementsFor(state.prog, state.entry) || []) {
      if (cat.courses.includes(code) || cat.courses.includes(S.canonicalCode(code))) {
        const k = S.categoryKind(cat);
        if (!best || k === 'required') best = k;
      }
    }
    return best;
  }
  function catName(id) {
    const cat = (S.requirementsFor(state.prog, state.entry) || []).find((c) => c.id === id);
    return cat ? { name: cat.name, kind: S.categoryKind(cat), courses: cat.courses } : { name: id, kind: '', courses: [] };
  }

  // Cell text -> entries [{code, sec, type}]: "IE 305 R" -> IE 305, R; "IE 305-B" -> IE 305 section B
  function entries(text) {
    return String(text || '').split(/\s*[\/,;]\s*/).map((t) => t.trim().toUpperCase().replace(/\s+/g, ' ')).filter(Boolean)
      .map((t) => {
        const m = t.match(/^([A-Z]+ ?\d+[A-Z]?)(?: ?-([A-Z0-9]+))?(?: (R|L|D|S))?$/);
        if (!m) return { code: t, sec: '', type: '', raw: t, other: true };
        const code = m[1].replace(/^([A-Z]+)(\d)/, '$1 $2');
        return { code, sec: m[2] || '', type: m[3] || '', raw: t };
      });
  }
  // SU's lecture sections with a fixed time (0 when none or all TBA). Groups such as A1/A2 are one
  // lecture split for labs or rooms, so they count once.
  function suSections(code) {
    const lec = course(code)?.classes.find((k) => !k.type);
    if (!lec) return 0;
    return new Set(lec.sections.filter((s) => s.schedule.some((m) => m.start >= 0)).map((s) => String(s.group).replace(/\d+$/, '') || s.group)).size;
  }
  // Sections of a course written in any plan of this term (Fall or Spring)
  function sectionsAnywhere(code) {
    const out = new Set();
    for (const [k, p] of Object.entries({ ...FILE, ...local })) {
      if (Number(k.split('|')[1]) % 2 !== state.sem % 2) continue;
      for (const row of p.grid || []) for (const cell of row) for (const e of entries(cell)) if (e.code === code && e.sec && !e.type) out.add(e.sec);
    }
    return out;
  }

  // ---------- colours: one per course, in order of first use ----------
  const PALETTE = ['#cfe3fb', '#d7f0d9', '#fde2c4', '#f6d0e8', '#e3dafa', '#fbf1b8', '#cdeeee', '#f9d3d3', '#dde5c8', '#e6e6e6'];
  function colourMap(grid) {
    const m = new Map();
    for (const row of grid) for (const cell of row) for (const e of entries(cell)) {
      const k = e.other ? e.raw : e.code;
      if (BLOCKED.has(k) || m.has(k)) continue;
      m.set(k, PALETTE[m.size % PALETTE.length]);
    }
    return m;
  }

  // ---------- grid ----------
  function renderGrid() {
    const { grid } = plan();
    const colours = colourMap(grid);
    let h = `<thead><tr><th></th>${DAYS.map((d) => `<th>${esc(d)}</th>`).join('')}</tr></thead><tbody>`;
    for (let r = 0; r < ROWS; r++) {
      h += `<tr><th>${A.rowStart(r)}</th>`;
      for (let d = 0; d < 5; d++) {
        const text = grid[r]?.[d] || '';
        const es = entries(text);
        let style = '';
        if (BLOCKED.has(text.trim().toUpperCase())) style = 'class="blocked"';
        else if (es.length === 1) style = `style="background:${colours.get(es[0].other ? es[0].raw : es[0].code)}"`;
        else if (es.length > 1) style = 'class="multi"';
        const edge = r === 0 || r === ROWS - 1 ? ' edge' : '';
        const block = r >= 1 && r <= 9 && (r - 1) % 3 === 2 ? ' block-end' : '';
        h += `<td class="${edge}${block}"><input ${style} data-r="${r}" data-d="${d}" value="${esc(text)}" aria-label="${esc(DAYS[d])} ${A.rowStart(r)}" spellcheck="false"></td>`;
      }
      h += '</tr>';
    }
    $('grid').innerHTML = h + '</tbody>';
    $('note').value = plan().note || '';
  }

  // ---------- side list and checks ----------
  function renderSide() {
    const { grid } = plan();
    const sem = SUPlan.suggest(state.prog, state.entry)[state.sem] || [];
    // placed hours: code -> section ('' = whole course) -> type -> count; lecture days per code+section
    const placed = new Map();
    const days = new Map();
    grid.forEach((row, r) => row.forEach((cell, d) => {
      for (const e of entries(cell)) {
        if (e.other) continue;
        if (!placed.has(e.code)) placed.set(e.code, new Map());
        const bySec = placed.get(e.code);
        const t = bySec.get(e.sec) || {};
        t[e.type] = (t[e.type] || 0) + 1;
        bySec.set(e.sec, t);
        if (!e.type) {
          const key = e.sec ? `${e.code}-${e.sec}` : e.code;
          const x = days.get(key) || { code: e.code, days: new Set() };
          x.days.add(d);
          days.set(key, x);
        }
      }
    }));
    const typeShort = { '': 'Lecture', R: 'Recitation', L: 'Lab', D: 'Discussion', S: 'Studio' };
    const badge = (t, g, n) => `<span class="badge ${g === n ? 'ok' : g ? 'warn' : 'bad'}">${typeShort[t]} ${g}/${n} h</span>`;
    function hoursLine(code) {
      const need = hoursOf(code);
      const bySec = placed.get(code) || new Map();
      if (!need) return '<span class="muted">not in SU’s timetable this year (3 h lecture assumed)</span>';
      if (!Object.values(need).some((n) => n > 0)) return '<span class="badge plain">no fixed time</span>';
      const named = [...bySec.keys()].filter(Boolean).sort();
      const base = bySec.get('') || {};
      const types = [...new Set([...Object.keys(need), ...[...bySec.values()].flatMap((t) => Object.keys(t))])].filter((t) => typeShort[t] !== undefined);
      const su = suSections(code);
      const anywhere = sectionsAnywhere(code);
      const suNote = su > 1 ? ` <span class="small ${anywhere.size >= su ? 'muted' : 'bp-warn'}">SU has ${su} lecture sections${anywhere.size ? `; placed in all plans: ${[...anywhere].sort().join(', ')}` : ''}</span>` : '';
      if (!named.length) return types.map((t) => badge(t, base[t] || 0, need[t] || 0)).join(' ') + suNote;
      // one line per section (its lecture, plus anything written for that section), then the shared recitations/labs
      let out = named.map((sec) => {
        const mine = bySec.get(sec);
        return `<div class="bp-sec"><b>${esc(sec)}</b> ${types.filter((t) => mine[t] !== undefined).map((t) => badge(t, mine[t] || 0, need[t] || 0)).join(' ')}</div>`;
      }).join('');
      // written without a section, or needed and written nowhere
      const shared = types.filter((t) => base[t] !== undefined || ((need[t] || 0) > 0 && !named.some((sec) => bySec.get(sec)[t] !== undefined)));
      if (shared.length) out += `<div class="bp-sec"><b>All</b> ${shared.map((t) => badge(t, base[t] || 0, need[t] || 0)).join(' ')}</div>`;
      return out + suNote;
    }

    const fixed = sem.filter((c) => !SUPlan.isSlot(c));
    const slots = new Map();
    for (const c of sem.filter((c) => SUPlan.isSlot(c))) { const id = SUPlan.slotCatId(c); slots.set(id, (slots.get(id) || 0) + 1); }

    let h = '<ul class="bp-list">';
    for (const code of fixed) {
      const k = kindOf(code) || 'required';
      h += `<li><span class="chip ${esc(k)}">${esc(code)}</span> <span class="small muted">${esc(A.courseName?.(code) || '')}</span><div>${hoursLine(code)}</div></li>`;
    }
    for (const [id, n] of slots) {
      const cat = catName(id);
      const everywhere = anyPlan();
      const offered = cat.courses.filter((c) => course(c) || everywhere.has(c));
      const used = offered.filter((c) => placed.has(c));
      h += `<li><span class="chip ${esc(cat.kind)}">${n} × ${esc(cat.name)}</span>`;
      if (offered.length && offered.length <= 40) {
        h += `<div class="small">Run in Fall and Spring (bold: in this grid): ${offered.map((c) => `<span class="${placed.has(c) ? 'in' : 'muted'}">${esc(c)}</span>`).join(', ')}</div>`;
        for (const c of used) h += `<div>${esc(c)} ${hoursLine(c)}</div>`;
      } else if (offered.length) h += `<div class="small muted">${offered.length} run in Fall and Spring</div>`;
      h += '</li>';
    }
    // courses in the grid that are not in this semester's plan
    const inPlan = new Set([...fixed, ...[...slots.keys()].flatMap((id) => catName(id).courses)]);
    const extra = [...placed.keys()].filter((c) => !inPlan.has(c));
    if (extra.length) h += `<li><span class="small muted">In the grid, not in this semester's plan:</span> ${extra.map((c) => `<span class="chip free">${esc(c)}</span>`).join(' ')}</li>`;
    $('courses').innerHTML = h + '</ul>';

    // checks
    const msgs = [];
    // Required courses: can a student pick one lecture section of each (and one group of each
    // recitation/discussion written with a group, e.g. "SPS 303-1 D") so nothing overlaps?
    // Recitations/labs written without a section belong to every section of the course.
    const lecs = new Map();                                  // code -> Map sec -> Set(hour)
    const groups = new Map();                                // code -> Map type -> Map group -> Set(hour)
    const shared = new Map();                                // code -> Set(hour)
    const addTo = (m, k, h) => { if (!m.has(k)) m.set(k, new Set()); m.get(k).add(h); };
    grid.forEach((row, r) => row.forEach((cell, d) => {
      for (const e of entries(cell)) {
        if (e.other || !fixed.includes(e.code)) continue;
        const h = d * ROWS + r;
        if (!e.type) { if (!lecs.has(e.code)) lecs.set(e.code, new Map()); addTo(lecs.get(e.code), e.sec, h); }
        else if (e.sec) {
          if (!groups.has(e.code)) groups.set(e.code, new Map());
          const g = groups.get(e.code);
          if (!g.has(e.type)) g.set(e.type, new Map());
          addTo(g.get(e.type), e.sec, h);
        } else addTo(shared, e.code, h);
      }
    }));
    const codes = [...new Set([...lecs.keys(), ...groups.keys(), ...shared.keys()])];
    const choices = codes.map((code) => {
      let list = [...(lecs.get(code) || new Map([['', new Set()]]))].map(([sec, hrs]) => ({ code, sec, keys: [`${code}|${sec}`], hrs: new Set([...hrs, ...(shared.get(code) || [])]) }));
      for (const [type, gs] of groups.get(code) || []) {
        list = list.flatMap((c) => [...gs].map(([g, hrs]) => ({ ...c, keys: [...c.keys, `${code}|${type}|${g}`], hrs: new Set([...c.hrs, ...hrs]) })));
      }
      return list;
    });
    const usable = new Set();
    let combos = 0;
    (function pick(i, used, chosen) {
      if (combos >= 5000) return;
      if (i === choices.length) { combos++; chosen.forEach((c) => c.keys.forEach((k) => usable.add(k))); return; }
      for (const c of choices[i]) {
        if ([...c.hrs].some((h) => used.has(h))) continue;
        c.hrs.forEach((h) => used.add(h));
        chosen.push(c);
        pick(i + 1, used, chosen);
        chosen.pop();
        c.hrs.forEach((h) => used.delete(h));
      }
    })(0, new Set(), []);
    const overlap = (a, b) => [...a.hrs].some((h) => b.hrs.has(h));
    if (codes.length && !combos) {
      const pairs = [];
      for (let i = 0; i < choices.length; i++) for (let j = i + 1; j < choices.length; j++) {
        if (choices[i].every((a) => choices[j].every((b) => overlap(a, b)))) pairs.push(`${codes[i]} and ${codes[j]}`);
      }
      msgs.push(['bad', `No clash-free choice of sections for the required courses${pairs.length ? `: ${pairs.join(', ')} always share an hour` : ''}`]);
    } else {
      for (const code of codes) {
        const ls = lecs.get(code);
        if (ls && ls.size > 1) for (const sec of ls.keys()) if (!usable.has(`${code}|${sec}`)) msgs.push(['plain', `${code}-${sec} can't be used by this semester: it clashes with the other required courses`]);
        for (const [type, gs] of groups.get(code) || []) if (gs.size > 1) for (const g of gs.keys()) {
          if (!usable.has(`${code}|${type}|${g}`)) msgs.push(['plain', `${code}-${g} ${type} can't be used by this semester: it clashes with the other required courses`]);
        }
      }
    }
    // Cells: an elective that meets with a required course that has no other section; sections of one course together
    const single = (code) => fixed.includes(code) && (choices[codes.indexOf(code)]?.length || 1) === 1;
    grid.forEach((row, r) => row.forEach((cell, d) => {
      const es = entries(cell).filter((e) => !e.other);
      if (es.length < 2) return;
      const where = `${DAYS[d].slice(0, 3)} ${A.rowStart(r)}`;
      if (new Set(es.map((e) => e.code)).size === 1) return;
      const req = es.filter((e) => single(e.code));
      const elec = es.filter((e) => !fixed.includes(e.code));
      if (req.length && elec.length) msgs.push(['warn', `${where}: ${es.map((e) => e.raw).join(' + ')} share an hour (a student can't take both)`]);
    }));
    if (codes.length && combos) msgs.unshift(['ok', `${combos >= 5000 ? '5000+' : combos} clash-free choice${combos === 1 ? '' : 's'} of sections for the required courses`]);
    for (const [key, { code, days: ds }] of days) {
      if (SU_TIMES(code)) continue;
      const list = [...ds].sort();
      for (let i = 1; i < list.length; i++) if (list[i] - list[i - 1] < 2) msgs.push(['warn', `${key} meets on ${DAYS[list[i - 1]]} and ${DAYS[list[i]]}: no day between`]);
      const need = hoursOf(code) || {};
      const hasRec = Object.keys(need).some((t) => t === 'R' || t === 'L');
      if (hasRec && list.some((d) => d !== 0 && d !== 2)) msgs.push(['warn', `${key} has a recitation or lab, so its lectures should be on Mon/Wed`]);
    }
    for (const [code, bySec] of placed) for (const ty of new Set([...bySec.values()].flatMap((t) => Object.keys(t)))) {
      if (!ty || SU_TIMES(code)) continue;
      const fri = grid.some((row) => entries(row[4]).some((e) => e.code === code && e.type === ty));
      const off = grid.some((row) => row.slice(0, 4).some((c) => entries(c).some((e) => e.code === code && e.type === ty)));
      if (off || !fri) msgs.push(['warn', `${code} ${ty}: recitations and labs go on Friday`]);
    }
    const LABEL = { bad: 'Clash', warn: 'Check', plain: 'Note', ok: 'OK' };
    $('clashes').innerHTML = msgs.some(([c]) => c !== 'ok')
      ? `<ul class="bp-checks">${msgs.map(([c, m]) => `<li><span class="badge ${c}">${LABEL[c]}</span> ${esc(m)}</li>`).join('')}</ul>`
      : `<p><span class="badge ok">No clashes</span>${msgs.length ? ` <span class="small muted">${esc(msgs[0][1])}</span>` : ''}</p>`;
  }

  function render() { renderGrid(); renderSide(); }

  // ---------- events ----------
  $('grid').addEventListener('change', (ev) => {
    const el = ev.target.closest('input');
    if (!el) return;
    const p = structuredClone(plan());
    p.grid[+el.dataset.r][+el.dataset.d] = el.value.trim();
    setPlan(p);
    status('Saved in this browser');
    render();
  });
  // Enter / arrows move between cells like a spreadsheet
  $('grid').addEventListener('keydown', (ev) => {
    const el = ev.target.closest('input');
    if (!el) return;
    const mv = { Enter: [1, 0], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[ev.key];
    if (!mv) return;
    ev.preventDefault();
    el.dispatchEvent(new Event('change', { bubbles: true }));
    const r = +el.dataset.r + mv[0], d = +el.dataset.d + mv[1];
    $('grid').querySelector(`input[data-r="${r}"][data-d="${d}"]`)?.focus();
  });
  $('note').addEventListener('change', () => { const p = structuredClone(plan()); p.note = $('note').value; setPlan(p); status('Saved in this browser'); });

  $('prog').addEventListener('change', () => { state.prog = $('prog').value; A.save('bp-prog', state.prog); fillEntries(); A.save('bp-entry', state.entry); render(); });
  $('sem').addEventListener('change', () => { state.sem = Number($('sem').value); A.save('bp-sem', String(state.sem)); render(); });
  $('entry').addEventListener('change', () => { state.entry = $('entry').value; A.save('bp-entry', state.entry); render(); });

  let statusTimer;
  function status(t) { $('status').textContent = t; clearTimeout(statusTimer); statusTimer = setTimeout(() => { $('status').textContent = ''; }, 2500); }

  // Google Sheets: tab-separated, header row with days, times as "9,40"
  function toTSV() {
    const { grid } = plan();
    const lines = [['', ...DAYS].join('\t')];
    grid.forEach((row, r) => lines.push([`${8 + r},40`, ...row].join('\t')));
    return lines.join('\n');
  }
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(toTSV()); status('Copied: paste into cell A1 in Google Sheets'); }
    catch { $('paste-text').value = toTSV(); $('paste-dlg').showModal(); }
  });
  $('paste').addEventListener('click', () => { $('paste-text').value = ''; $('paste-dlg').showModal(); });
  $('paste-dlg').addEventListener('close', () => {
    if ($('paste-dlg').returnValue !== 'ok') return;
    let rows = $('paste-text').value.replace(/\r/g, '').split('\n').filter((l) => l.trim()).map((l) => l.split('\t'));
    // drop the day header row and the time column if they are there
    if (rows.length && /^(mon|pazartesi)/i.test((rows[0][1] || rows[0][0] || '').trim())) rows = rows.slice(1);
    if (rows.length && rows.every((r) => /^\s*\d{1,2}[,.:]\d{2}\s*$/.test(r[0] || '') || !(r[0] || '').trim())) rows = rows.map((r) => r.slice(1));
    // 10 rows = no 08:40 row in the paste? keep 11 when given; otherwise start at 08:40
    const grid = emptyGrid();
    rows.slice(0, ROWS).forEach((r, i) => r.slice(0, 5).forEach((c, d) => { grid[i][d] = c.trim(); }));
    const p = structuredClone(plan());
    p.grid = grid;
    setPlan(p);
    status('Pasted');
    render();
  });
  $('clear').addEventListener('click', () => {
    if (!confirm('Clear this grid?')) return;
    setPlan({ ...structuredClone(plan()), grid: emptyGrid() });
    render();
  });
  $('reset').addEventListener('click', () => {
    if (!confirm('Drop this browser\'s edits for this program and semester?')) return;
    delete local[key()];
    saveLocal();
    render();
  });
  $('download').addEventListener('click', () => {
    const all = { ...FILE, ...local };
    for (const k of Object.keys(all)) if (all[k].grid.every((r) => r.every((c) => !c)) && !all[k].note) delete all[k];
    const head = '/* Block plans: one week grid per program and suggested-plan semester (blocks.html).\n'
      + '   Key "program|semester": semester 0 = Year 1 Fall, 1 = Year 1 Spring … 7 = Year 4 Spring.\n'
      + '   grid = 11 rows (08:40 … 18:40) × 5 days (Mon … Fri); a cell holds course codes, several split by " / ".\n'
      + '   Edits on the page are kept in the browser; "Download data file" writes this file again. */\n';
    const blob = new Blob([`${head}window.BLOCK_PLANS = ${JSON.stringify(all, null, 2)};\n`], { type: 'text/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'block-plans.js';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  render();
})();
