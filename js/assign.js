/* Assignment tab: a draft timetable for IE's required courses and core electives (data/draft-ie.js) next to the
   times in the block plans today. Two courses a student could take in the same term (neither is needed
   before the other, as on the Flowchart) must have sections that don't meet. Read only.
   This semester tab (semester.html, <body data-page="semester">): the same view for SU's own timetable of the
   semester in data/courses.js, scored against the draft and the Algorithm timetable (data/algo-ie.js, ie_fast.py: filled in rounds) with objective().
   There a program can be picked (?p=cs): CS has the Algorithm timetable (data/algo-cs.js) but no Gurobi draft. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const esc = A.esc;
  const ROWS = 11;                                   // 08:40 ... 18:40
  const DAY = 'MTWRF';
  const TYPE = { R: 'Recitation', L: 'Lab', D: 'Discussion', N: 'Group' };
  const $ = (id) => document.getElementById(id);
  const SEMESTER = document.body.dataset.page === 'semester';
  const SPRING = window.SPRING;                      // spring.html: this page with spring data (js/spring-data.js)
  // program: ?p=cs in the address, else the last one picked; the Assignment tab is IE only
  const PROGRAMS = { first: 'First year', ie: 'IE', cs: 'CS', combined: 'All programs' };   // first: first-year courses, the same for every program
  for (const f of window.SU_PROGRAMS.faculties) for (const g of f.programs) if (!PROGRAMS[g.id]) PROGRAMS[g.id] = g.id.toUpperCase();   // the other programs
  const ask = new URLSearchParams(location.search).get('p');
  const PROG = !SEMESTER ? 'ie' : PROGRAMS[ask] && window.ALGO_ASSIGNMENT[ask] ? ask : (window.ALGO_ASSIGNMENT[A.remember('program', 'ie')] ? A.remember('program', 'ie') : 'ie');
  if (SEMESTER) A.save('program', PROG);
  // courses: required + core electives (?c=core), also area electives (?c=area: the "<program>_area" timetables), also free electives (?c=free)
  const askC = new URLSearchParams(location.search).get('c') || A.remember('courses', 'core');
  const LEVEL = SEMESTER && PROG !== 'first' && ['area', 'free'].includes(askC) && window.ALGO_ASSIGNMENT[`${PROG}_${askC}`] ? askC : 'core';
  const FIRST = PROG === 'first';
  if (SEMESTER && !FIRST && !SPRING) A.save('courses', LEVEL);
  const AREA_ON = LEVEL !== 'core';
  const FREE_ON = LEVEL === 'free';
  const KEY = AREA_ON ? `${PROG}_${LEVEL}` : PROG;
  const DRAFT = KEY === 'ie' && !SPRING ? window.DRAFT_ASSIGNMENT.ie : null;      // our Gurobi draft: IE only, without area electives
  const LIST = DRAFT || window.ALGO_ASSIGNMENT[KEY];
  const CODES = LIST.map((c) => c.code);
  const CORE = new Set(LIST.filter((c) => c.core).map((c) => c.code));     // every elective (core or area)
  const AREA = new Set(LIST.filter((c) => c.area).map((c) => c.code));     // area electives
  const FREE = new Set(LIST.filter((c) => c.free).map((c) => c.code));     // free electives
  const EXAMPLE = FIRST ? ['MATH 101', 'NS 101', 'SPS 101', 'IF 100', 'CIP 101', 'HIST 191', 'TLL 101'] : PROG === 'cs' ? ['CS 201', 'MATH 203', 'MATH 212', 'PHYS 113'] : ['ie', 'combined'].includes(PROG) ? ['DSA 201', 'ENS 209', 'IE 303', 'MATH 203', 'PHYS 113'] : LIST.filter((c) => !c.core).slice(0, 4).map((c) => c.code);
  const STATUS = Object.fromEntries(LIST.filter((c) => c.progs).map((c) => [c.code, c.progs]));   // Combined: required, core or area in each program

  const slots = (text) => text.split(',').map((x) => DAY.indexOf(x[0]) * ROWS + Number(x.slice(1)) - 8);
  const sorted = (hrs) => [...hrs].sort((a, b) => a - b);
  const label = (hrs) => A.slotsLabel(sorted(hrs).map((s) => Math.floor(s / ROWS) * A.ROWS + (s % ROWS)));
  const keyOf = (hrs) => sorted(hrs).join(',');

  // Every timetable in one shape: code -> { lec: [{ sec, hrs }], grp: [{ type, sec, hrs }] }
  const fromList = (list) => new Map(CODES.map((code) => {
    const c = list.find((x) => x.code === code) || { lec: {} };
    return [code, {
      lec: Object.entries(c.lec).map(([sec, t]) => ({ sec, hrs: slots(t) })),
      grp: [[c.type, c.grp], ['L', c.labs]].flatMap(([type, times]) => (times || []).map((t, i, all) => ({ type, sec: all.length > 1 ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i] : '', hrs: slots(t) }))),      // labs: only spring has courses with both
    }];
  }));
  const draft = DRAFT && fromList(DRAFT);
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
      if (type) out.get(code).grp.push({ type, sec, hrs: sorted(hrs) }); else out.get(code).lec.push({ sec, hrs: sorted(hrs) });
    }
    return out;
  }
  // SU's own sections this semester; sections without a time are left out
  function fromSU() {
    const out = new Map(CODES.map((c) => [c, { lec: [], grp: [] }]));
    for (const c of window.COURSE_DATA.courses) {
      if (!out.has(c.code)) continue;
      for (const k of c.classes) for (const s of k.sections) {
        const hrs = sorted(s.schedule.flatMap((t) => Array.from({ length: t.duration }, (_, i) => t.day * ROWS + t.start + i)));
        const sec = s.group === '0' ? '' : s.group;
        if (hrs.length) out.get(c.code)[k.type ? 'grp' : 'lec'].push({ type: k.type, sec, hrs });
      }
    }
    return out;
  }
  const GUROBI = SEMESTER && window.GUROBI_ASSIGNMENT?.[KEY];       // gurobi_model.py: the Algorithm's rules solved exactly
  const TABLES = SEMESTER ? { su: fromSU(), ...(draft ? { draft } : {}), algo: fromList(window.ALGO_ASSIGNMENT[KEY]), ...(GUROBI ? { gurobi: fromList(GUROBI.list) } : {}) } : { draft, now: fromPlans() };
  const BASE = SEMESTER ? 'su' : 'now';
  const VIEWS = (SEMESTER ? [['su', 'SU this semester'], ['draft', 'Old Gurobi draft (older rules)'], ['algo', SPRING ? SPRING.name : 'Algorithm'], ['gurobi', 'Gurobi']] : [['draft', 'Draft'], ['now', 'Block plans today']]).filter(([v]) => TABLES[v]);
  const NEW = VIEWS.map((v) => v[0]).filter((v) => v !== BASE);     // the timetables compared with BASE

  // Demand: students in each course this semester (data/enrolment.js). Courses that aren't open have none and are left out.
  const demand = new Map();
  {
    for (const c of window.COURSE_DATA.courses) {
      if (!CODES.includes(c.code)) continue;
      const crns = c.classes.flatMap((k) => k.sections.map((s) => s.crn));    // only counted sections are in the file
      demand.set(c.code, crns.reduce((t, crn) => t + (window.ENROLMENT.seats[crn] || [0, 0])[1], 0));
    }
  }
  const SHOWN = CODES.filter((c) => demand.get(c) > 0);          // courses no one is taking now are left out

  // ---------- which courses can be taken in the same term ----------
  // Worked out for each program on its own courses (Combined: IE and CS each, then put together).
  // Courses that must be done before a course. Of an "A or B" prerequisite only what every option needs
  // counts (CS 306 needs CS 204 or DSA 201, so a student with DSA 201 can take CS 204 and CS 306 together).
  function model(codes, id) {
    const pool = SPRING ? SPRING.pools[id] : codes;
    const onChart = (group) => { const here = group.filter((p) => pool.includes(p)); return here.length ? here : group; };
    function needs(code, path = []) {
      const out = new Set();
      if (path.includes(code)) return out;
      for (const group of SUPlan.prereqOf(code)) {
        const sets = onChart(group).map((p) => new Set([p, ...needs(p, [...path, code])]));
        for (const c of sets[0]) if (sets.every((x) => x.has(c))) out.add(c);
      }
      return out;
    }
    // First term a course can be taken, as on the Flowchart: 2 = Year 2 Fall ... 7 = Year 4 Spring
    function firstTerm(code) {
      if (!pool.includes(code)) return 1;
      if (code === 'ENS 491') return 6;
      return Math.max(2, ...SUPlan.prereqOf(code).map((g) => Math.min(...onChart(g).map(firstTerm)) + 1));
    }
    const yearOf = new Map(codes.map((c) => [c, FIRST ? 1 : Math.min(SPRING ? 4 : 99, Math.floor(firstTerm(c) / 2) + 1)]));
    const before = new Map(codes.map((c) => [c, needs(c)]));
    return { codes, yearOf, before, together: (a, b) => !before.get(a).has(b) && !before.get(b).has(a) };
  }
  const COMBINED = PROG === 'combined';
  const listCodes = (list) => list.map((c) => c.code);
  // each program: its courses and its core electives
  // Combined: every program (IE's courses from the draft's list, as on IE's own page)
  const MEMBERS = COMBINED ? Object.keys(PROGRAMS).filter((p) => p !== 'combined' && p !== 'first' && window.ALGO_ASSIGNMENT[p])
    .map((p) => [p === 'ie' && !AREA_ON && !SPRING ? window.DRAFT_ASSIGNMENT.ie : window.ALGO_ASSIGNMENT[AREA_ON ? `${p}_${LEVEL}` : p], PROGRAMS[p], p]).map(([list, name, p]) => ({ name, ...model(listCodes(list), p), core: new Set(list.filter((c) => c.core).map((c) => c.code)) }))
    : [{ name: PROGRAMS[PROG], ...model(CODES, PROG), core: CORE }];
  const ALL = COMBINED ? model(CODES, 'combined') : MEMBERS[0];
  const yearOf = new Map(CODES.map((c) => [c, Math.min(...MEMBERS.filter((m) => m.codes.includes(c)).map((m) => m.yearOf.get(c)))]));   // Combined: the lower year
  const YEARS = FIRST ? [1] : [2, 3, 4];
  const before = ALL.before;
  const together = ALL.together;
  const PAIRS = [];
  const PAIR_KIND = new Map();          // pair -> 0, 1 or 2 core electives in it (Combined: the program where it has the fewest)
  // only pairs of the same year count: a clash with a course of another year is not scored. Combined: a pair counts if it counts in some program.
  for (const m of MEMBERS) {
    const here = SHOWN.filter((c) => m.codes.includes(c));
    here.forEach((a, i) => here.slice(i + 1).forEach((b) => {
      if (!m.together(a, b) || m.yearOf.get(a) !== m.yearOf.get(b)) return;
      const [x, y] = SHOWN.indexOf(a) < SHOWN.indexOf(b) ? [a, b] : [b, a];
      const k = `${x}|${y}`;
      const cores = [x, y].filter((c) => m.core.has(c)).length;
      if (!PAIR_KIND.has(k)) PAIRS.push([x, y]);
      PAIR_KIND.set(k, Math.min(cores, PAIR_KIND.get(k) ?? 2));
    }));
  }

  function waysOf(table, code) {
    const c = table.get(code);
    const lec = c.lec.length ? c.lec : [{ sec: '', hrs: [] }];
    let ways = lec.map((l) => ({ code, l, gs: [], hrs: l.hrs }));
    for (const type of new Set(c.grp.map((g) => g.type))) {        // one recitation, one lab, ...
      ways = ways.flatMap((w) => c.grp.filter((g) => g.type === type && !g.hrs.some((h) => w.hrs.includes(h))).map((g) => ({ ...w, gs: [...w.gs, g], hrs: [...w.hrs, ...g.hrs] })));
    }
    return ways;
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

  // ---------- OBJECTIVE: minimize  sum over courses c of  demand(c) x clashes(c) ----------
  // clashes(c) = courses a student could take with c but can't, because every choice of sections meets
  function objective(table) {
    const bad = badPairs(table);
    const rows = SHOWN.map((c) => {
      const clashes = bad.filter((p) => p.includes(c)).map((p) => (p[0] === c ? p[1] : p[0]));
      return { code: c, demand: demand.get(c), clashes, score: demand.get(c) * clashes.length };
    });
    return { rows, total: rows.reduce((t, r) => t + r.score, 0) };
  }

  // ---------- colours: required courses dark, core electives light, area electives white with a coloured edge, free electives grey; hues spread out within each year ----------
  const STYLE = new Map();
  const kindOf = (c) => (FREE.has(c) ? 3 : AREA.has(c) ? 2 : CORE.has(c) ? 1 : 0);
  for (const y of YEARS) for (const kind of [0, 1, 2, 3]) {
    const list = CODES.filter((c) => yearOf.get(c) === y && kindOf(c) === kind);
    list.forEach((c, i) => {
      const h = Math.round((i * 360) / list.length + [215, 12, 100, 160][kind]) % 360;
      STYLE.set(c, [`background:hsl(${h} 62% 31%);color:#fff;border-color:hsl(${h} 62% 31%)`, `background:hsl(${h} 75% 88%);color:hsl(${h} 70% 20%);border-color:hsl(${h} 55% 55%)`, `background:#fff;color:hsl(${h} 65% 28%);border-color:hsl(${h} 55% 50%)`, `background:#eceef1;color:hsl(${h} 45% 28%);border-color:#c3c8d0`][kind]);
    });
  }

  // ---------- page ----------
  const state = { table: VIEWS[0][0], pick: new Set(EXAMPLE), earlier: false, who: A.remember('week-instructors', 'yes') === 'yes' };
  const T = SEMESTER ? window.SUTeach : null;                        // who teaches each lecture now (js/instructors.js)
  const isNew = (code, kind, o) => !TABLES[BASE].get(code)[kind].some((x) => keyOf(x.hrs) === keyOf(o.hrs));
  const mark = (code, kind, o) => (state.table !== BASE && isNew(code, kind, o) ? ' <span class="badge warn">New</span>' : '');

  const KINDS = AREA_ON ? [['Required + required', 0], ['Required + elective (core or area)', 1], ['Elective + elective', 2]] : [['Required + required', 0], ['Required + core elective', 1], ['Core + core', 2]];
  const coresIn = (p) => PAIR_KIND.get(p.join('|'));
  const BAD = Object.fromEntries(Object.entries(TABLES).map(([k, t]) => [k, badPairs(t)]));
  const NAME = Object.fromEntries(VIEWS);
  function renderScore() {
    $('score').innerHTML = `<div class="table-wrap"><table class="data as-score"><thead><tr><th>Pairs a student could take together that always meet</th><th>${esc(NAME[BASE])}</th>${NEW.map((t) => `<th>${esc(NAME[t])}</th>`).join('')}<th>Out of</th></tr></thead><tbody>${KINDS.map(([name, k]) => {
      const n = (t) => BAD[t].filter((p) => coresIn(p) === k).length;
      return `<tr><td>${name}</td><td>${n(BASE)}</td>${NEW.map((t) => `<td><b>${n(t)}</b></td>`).join('')}<td>${PAIRS.filter((p) => coresIn(p) === k).length}</td></tr>`;
    }).join('')}</tbody></table></div>`;
    $('bad').innerHTML = KINDS.map(([name, k]) => {
      const list = BAD[state.table].filter((p) => coresIn(p) === k);
      return `<p><b>${name}:</b> ${list.length ? esc(list.map((p) => p.join(' and ')).join('; ')) : 'none'}.</p>`;
    }).join('');
  }
  function renderObjective() {
    const su = objective(TABLES.su);
    const ours = NEW.map((t) => ({ t, ...objective(TABLES[t]) }));
    ours.forEach((o) => { o.by = new Map(o.rows.map((r) => [r.code, r])); });
    const num = (n) => n.toLocaleString('en-US');
    const lower = (n) => (su.total ? ` <small>${Math.round(100 * (su.total - n) / su.total)}% lower</small>` : '');
    const cell = (r) => `<td${r.clashes.length ? ` title="${esc(r.clashes.join(', '))}"` : ''}>${r.clashes.length}</td><td>${num(r.score)}</td>`;
    $('tiles').innerHTML = [[NAME.su, num(su.total)], ...ours.map((o) => [NAME[o.t], num(o.total) + lower(o.total)])]
      .map(([l, v]) => `<div class="tile"><b>${v}</b><span>${esc(l)}</span></div>`).join('');
    if (SPRING) $('gurobi-note').innerHTML = SPRING.note;
    if (GUROBI) {
      const t = GUROBI.minutes < 1 ? `${Math.max(1, Math.round(GUROBI.minutes * 60))} s` : `${Math.round(GUROBI.minutes)} min`;
      $('gurobi-note').innerHTML = GUROBI.optimal
        ? `<b>Gurobi: proven optimal</b> (${t}). No timetable under these rules can score lower than ${num(GUROBI.objective)}.`
        : `<b>Gurobi: best found${GUROBI.search ? `, not proven optimal</b> (a quick search gave the first answer, then Gurobi worked on it for ${t}).` : ` in ${t}, not proven optimal.</b>`} The best possible score is somewhere between ${num(Math.max(0, Math.ceil(GUROBI.bound - 1e-6)))} and ${num(GUROBI.objective)} (gap ${Math.round(100 * (GUROBI.objective - GUROBI.bound) / GUROBI.objective)}%).`;
    }
    const heads = ['su', ...NEW].map((t) => `<th colspan="2">${esc(NAME[t])}</th>`).join('');
    $('objective').innerHTML = `<div class="table-wrap"><table class="data as-score"><thead><tr><th rowspan="2">Course</th><th rowspan="2">Students</th>${heads}</tr><tr>${'<th>Clashes</th><th>Score</th>'.repeat(1 + NEW.length)}</tr></thead><tbody>${[...su.rows].sort((a, b) => b.score - a.score || b.demand - a.demand).map((r) => `<tr><td>${chip(r.code, '', '')}</td><td>${r.demand ? num(r.demand) : 'not listed'}</td>${cell(r)}${ours.map((o) => cell(o.by.get(r.code))).join('')}</tr>`).join('')}</tbody><tfoot><tr><th>Total</th><th></th><th></th><th>${num(su.total)}</th>${ours.map((o) => `<th></th><th>${num(o.total)}</th>`).join('')}</tr></tfoot></table></div>`;
  }
  function courseTable(codes) {
    const table = TABLES[state.table];
    return `<div class="table-wrap"><table class="data"><thead><tr><th>Course</th><th>Lecture${T ? ' and instructor' : ''}</th><th>Recitation or lab (one of these)</th></tr></thead><tbody>${codes.map((code) => {
      const c = table.get(code);
      return `<tr><td>${chip(code, '', '')}<div class="small muted">${esc(SUPlan.info(code).name)}${STATUS[code] ? ` · ${esc(Object.entries(STATUS[code]).map(([p, k]) => `${PROGRAMS[p]} ${k === 'req' ? 'required' : k === 'area' ? 'area elective' : k === 'free' ? 'free elective' : 'core'}`).join(', '))}` : ''}</div></td>`
        + `<td>${c.lec.map((l) => `<div>${l.sec ? `<b>${esc(l.sec)}</b> ` : ''}${esc(label(l.hrs))}${mark(code, 'lec', l)}${T ? ` <span class="small muted">${esc(T.full(code, l.sec) || 'no instructor listed')}</span>` : ''}</div>`).join('') || '–'}</td>`
        + `<td>${c.grp.map((g) => `<div>${esc(TYPE[g.type] || g.type)}${g.sec ? ` <b>${esc(g.sec)}</b>` : ''}: ${esc(label(g.hrs))}${mark(code, 'grp', g)}</div>`).join('') || '–'}</td></tr>`;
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
  // who: the lecture section whose instructor is written in the chip
  const chip = (code, sec, type, who) => `<div class="as-chip" data-c="${esc(code)}"${who ? ` title="${esc(T.full(code, who) || 'No instructor listed')}"` : ''} style="${STYLE.get(code)}">${esc(code)}${sec ? `-${esc(sec)}` : ''}${type ? ` <i>${esc((TYPE[type] || type).toLowerCase())}</i>` : ''} (${demand.get(code) || 0})${who && T.short(code, who) ? `<small>${esc(T.short(code, who))}</small>` : ''}</div>`;
  function renderYears() {
    const table = TABLES[state.table];
    const open = new Set([...document.querySelectorAll('#years details[open]')].map((d) => d.dataset.y));
    $('years').innerHTML = YEARS.map((y) => {
      const own = SHOWN.filter((c) => yearOf.get(c) === y);
      const codes = SHOWN.filter((c) => yearOf.get(c) === y || (state.earlier && yearOf.get(c) < y));
      const row = (kind) => { const list = codes.filter((c) => kindOf(c) === kind); return list.length ? `<div class="as-key"><span class="small muted">${['Required', 'Core electives', 'Area electives', 'Free electives'][kind]}</span>${list.map((c) => chip(c, '', '')).join('')}</div>` : ''; };
      return `<section class="as-year"><h3 class="as-h">Year ${y}</h3>`
        + `<p class="small muted">${own.length === 1 ? '1 course opens' : `${own.length} courses open`} in Year ${y}${y > 2 ? '; the courses of earlier years can still be taken' : ''}.${y === 4 ? ' ENS 492 (Spring) has no time set.' : ''}</p>${row(0)}${row(1)}${row(2)}${row(3)}`
        + grid((s) => codes.map((code) => {
          const c = table.get(code);
          return c.lec.filter((l) => l.hrs.includes(s)).map((l) => chip(code, l.sec, '', T && state.who ? l.sec || '0' : null)).join('') + c.grp.filter((g) => g.hrs.includes(s)).map((g) => chip(code, g.sec, g.type)).join('');
        }).join(''))
        + `<details data-y="${y}"${open.has(String(y)) ? ' open' : ''}><summary>Course times</summary>${courseTable(codes)}</details></section>`;
    }).join('');
  }
  // ---------- does anyone teach two lectures at the same hour? ----------
  // Combined: with the first year made for that timetable, and against SU's other courses (mostly graduate), which stay at SU's hours
  function renderTeachers() {
    const toCheck = [...TABLES[state.table]].flatMap(([code, c]) => c.lec.map((l) => ({ code, sec: l.sec, hrs: l.hrs.map((h) => Math.floor(h / ROWS) * 100 + (h % ROWS)) })));
    const firstKey = `first${state.table === 'gurobi' ? '_gurobi' : ''}${AREA_ON ? `_${LEVEL}` : ''}`;
    const firstList = COMBINED && state.table !== 'su' && (window.ALGO_ASSIGNMENT[firstKey] || window.ALGO_ASSIGNMENT[`first${AREA_ON ? `_${LEVEL}` : ''}`]);
    if (firstList) for (const c of firstList) for (const [sec, t] of Object.entries(c.lec)) toCheck.push({ code: c.code, sec, hrs: slots(t).map((h) => Math.floor(h / ROWS) * 100 + (h % ROWS)) });
    const r = T.check(toCheck, COMBINED);
    const along = SPRING && state.table !== 'su' ? r.others.filter((x) => SPRING.joint[x.a.code] || SPRING.joint[x.b.code]) : [];
    r.others = r.others.filter((x) => !along.includes(x));
    const pairs = [...new Set(along.map((x) => { const c = SPRING.joint[x.a.code] ? x.a.code : x.b.code; return `${x.name} (${SPRING.joint[c]} and ${c})`; }))];
    const when = (hrs) => A.slotsLabel([...hrs].sort((a, b) => a - b).map((h) => Math.floor(h / 100) * A.ROWS + (h % 100)));
    const cls = (l) => `${l.code}${l.sec ? ` ${l.sec}` : ''}`;
    const list = (rows) => `<ul>${rows.map((x) => `<li><b>${esc(x.name)}</b>: ${esc(cls(x.a))} and ${esc(cls(x.b))} · ${esc(when(x.hrs))}</li>`).join('')}</ul>`;
    const box = (title, note, rows) => (rows.length ? `<details><summary>${title} (${rows.length})</summary><p class="small muted">${note}</p>${list(rows)}</details>` : '');
    const alike = [...new Map(r.alike.map((x) => { const k = [...new Set([x.a.code, x.b.code])].sort().join(' and '); return [`${x.name}|${k}`, `${x.name} (${k})`]; })).values()];
    $('teachers').innerHTML = `<p><span class="badge ${r.twice.length ? 'bad' : 'ok'}">${r.twice.length ? `${r.twice.length} double booking${r.twice.length === 1 ? '' : 's'}` : 'No double booking'}</span> ${esc(NAME[state.table])}: ${r.twice.length ? 'the main instructor of two lectures that meet:' : 'no one is the main instructor of two lectures that meet.'} ${r.people} instructors checked${firstList ? ', first-year courses included' : ''}.</p>`
      + (r.twice.length ? list(r.twice) : '')
      + box("Meets a course that is not in our timetable", "The same main instructor also has this other course (mostly graduate), which stays at SU's own hours: it would have to move too.", r.others)
      + box('Co-instructors to check by hand', "At least one of the two courses is taught by several people. SU doesn't say who comes to which lecture, so this may be fine.", r.shared)
      + (alike.length ? `<details><summary>Left out, because SU does the same now (${alike.length})</summary><p class="small muted">One class with two codes, or a course's coordinator listed for all its sections: ${esc(alike.join('; '))}.</p></details>` : '')
      + (pairs.length ? `<details><summary>Left out, because it moves with ours (${pairs.length})</summary><p class="small muted">One class with two codes: ${esc(pairs.join('; '))}.</p></details>` : '');
  }
  function renderStudent() {
    $('pick').innerHTML = YEARS.map((y) => `<fieldset class="as-pick"><legend>Year ${y}</legend>${SHOWN.filter((c) => yearOf.get(c) === y).map((c) => `<label class="check"><input type="checkbox" value="${esc(c)}"${state.pick.has(c) ? ' checked' : ''}> ${chip(c, '', '')}</label>`).join('')}</fieldset>`).join('');
    const codes = SHOWN.filter((c) => state.pick.has(c));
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
    $('student').innerHTML = grid((s) => (w || []).filter((x) => x.hrs.includes(s)).map((x) => { const g = x.gs.find((o) => o.hrs.includes(s)); return g ? chip(x.code, g.sec, g.type) : chip(x.code, x.l.sec, ''); }).join(''));
  }
  if (SEMESTER) {
    $('program').innerHTML = Object.entries(PROGRAMS).filter(([p]) => window.ALGO_ASSIGNMENT[p])
      .map(([p, l]) => `<a href="?p=${p}&c=${LEVEL}"${p === PROG ? ' aria-current="true"' : ''}>${p === 'combined' ? 'Combined' : l}</a>`).join('');
    $('courses').innerHTML = FIRST ? '' : [['core', 'Required + core electives'], ['area', '+ Area electives'], ['free', '+ Free electives']].filter(([c]) => c === 'core' || window.ALGO_ASSIGNMENT[`${PROG}_${c}`])
      .map(([c, l]) => `<a href="?p=${PROG}&c=${c}"${c === LEVEL ? ' aria-current="true"' : ''}>${l}</a>`).join('');
    const which = FREE_ON ? 'required courses and core, area and free electives' : AREA_ON ? 'required courses, core electives and area electives' : 'required courses and core electives';
    $('courses').hidden = FIRST;
    $('prog-name').textContent = FIRST ? 'First-year' : COMBINED ? 'Combined schedules, all programs\'' : PROGRAMS[PROG];
    $('prog-lead').textContent = SPRING ? SPRING.lead(PROGRAMS[PROG], COMBINED) : FIRST
      ? "SU's own Fall 2026-2027 times for the first-year courses (100-level and lower, the same for every program), scored against the Algorithm timetable (classes placed one by one in rounds, no solver). PHYS 113 is not here: it is in the programs' own timetables. 2-hour lectures take the 2-hour day of a block; recitations are on Friday, Tuesday or Thursday, because a first-year student has four of them; big lectures go to hours when the other years (Combined Algorithm timetable) leave a big enough room free."
      : COMBINED
      ? `All ${MEMBERS.length} programs' ${which} in one timetable: SU's own Fall 2026-2027 times against the Algorithm timetable (classes placed one by one in rounds, no solver) and Gurobi. Both follow the same rules; a lab that needs a special room (such as FENS G049/G050) may use another day when that room is taken on Friday. A course is required if any program requires it (CS 300: IE core elective, CS required) and is placed early${AREA_ON ? '; an area (free) elective is one only if it is an area or free (only free) elective in every program that has it, and is placed last' : ''}. A pair counts if it counts in some program. Each program's own timetable is not changed. Only courses open this semester are here.`
      : `SU's own Fall 2026-2027 times for ${PROGRAMS[PROG]}'s ${which}, scored against ${DRAFT ? 'our old Gurobi draft (older rules), ' : ''}the Algorithm timetable (classes placed one by one in rounds, no solver${AREA_ON ? (FREE_ON ? '; area, then free electives are placed last' : '; area electives are placed last') : ''})${GUROBI ? ' and Gurobi (the same rules as a mathematical model, solved exactly)' : ''}. Only courses open this semester are here.`;
  }
  function render() {
    $('view').innerHTML = VIEWS.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === state.table}">${l}</button>`).join('');
    renderScore(); renderStudent(); renderYears();
    if (SEMESTER) {
      renderObjective(); renderTeachers();
      const noCount = CODES.filter((c) => !SHOWN.includes(c));
      $('enrol-note').textContent = SPRING ? SPRING.students : `Students = everyone enrolled in the course's lectures on ${window.ENROLMENT.date}${window.ENROLMENT.added ? ` (sections read later: ${[...new Set(Object.values(window.ENROLMENT.added))].join(', ')})` : ''} (SU's class search), from all programs${FIRST ? '' : `, not only ${PROGRAMS[PROG]}`}. Only clashes between courses of the same year count. SU doesn't say which courses a student wants together, so every pair counts the same apart from the number of students.${noCount.length ? ` ${noCount.join(', ')}: no students in the class search, so left out.` : ''} Assumes a student may pick any recitation or lab group. ${DRAFT ? 'The draft has' : 'The Algorithm timetable has'} SU's lecture sections, and one recitation or lab group for each different time (SU runs several at once in big courses)${DRAFT || FIRST ? '' : `; courses IE also has use the same sections and groups as in IE${PROG === 'cs' || COMBINED ? '' : ' (then those CS has, as in CS)'}`}.${COMBINED ? ' Combined: years and pairs are worked out in each program on its own; a course shows in its lowest year; "Required" = required in some program, "Core electives" = core in every program that has it. Sections: IE\'s, then CS\'s, for courses they have.' : ''}`;
    }
  }
  $('view').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) { state.table = b.dataset.v; render(); $('view').querySelector(`[data-v="${state.table}"]`).focus(); } });
  $('pick').addEventListener('change', (ev) => {
    const c = ev.target.value;
    if (ev.target.checked) state.pick.add(c); else state.pick.delete(c);
    renderStudent();
    $('pick').querySelector(`input[value="${c}"]`).focus();
  });
  $('who')?.addEventListener('change', () => { state.who = $('who').checked; A.save('week-instructors', state.who ? 'yes' : 'no'); renderYears(); });
  if ($('who')) $('who').checked = state.who;
  $('earlier').addEventListener('change', () => { state.earlier = $('earlier').checked; renderYears(); });
  // pointing at a class lights up the same course everywhere in that week
  $('years').addEventListener('mouseover', (ev) => {
    const code = ev.target.closest('.as-chip')?.dataset.c;
    document.querySelectorAll('#years .as-chip.off').forEach((x) => x.classList.remove('off'));
    if (code) ev.target.closest('.as-year').querySelectorAll('.as-chip').forEach((x) => x.classList.toggle('off', x.dataset.c !== code));
  });
  $('years').addEventListener('mouseleave', () => document.querySelectorAll('#years .as-chip.off').forEach((x) => x.classList.remove('off')));
  render();
})();
