/* Room assignment tab: the big rooms (81+ seats), laid out like the Big rooms tab, with a program's (?p=cs, ?p=combined, ...) lectures of the
   Gurobi timetable (data/gurobi-<p>.js; ?t=algo: the Algorithm timetable, data/algo-<p>.js) placed in them; ?c=area: with area electives, ?c=free: also free electives. Only lectures with more than 80 students need a big room;
   recitations and labs fit in normal rooms. Other courses are left out: this is a picture of IE's lectures only.
   First-year courses: their Algorithm timetable (data/algo-first.js) is placed together with the program's lectures, or (?f=su) they keep
   SU's own rooms and hours. HUM 201/202 and SPS 303, which the timetables keep at SU's hours, always keep SU's rooms.
   Combined also has "All classes" (?v=all): every lecture, recitation and lab in every room, from data/allrooms-<timetable>.js (room_model.py, Gurobi).
   Kept hours are taken before anything is placed. The rest is placed so that the fewest students are left without a seat. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const { esc, ROWS } = A;
  const $ = (sel) => document.querySelector(sel);
  const LARGE = 81;
  const REPAIRS = 2500;                                      // times a few of them are taken out and put back
  const TRY_LIMIT = 5000;                                    // room choices tried for the lectures that share only some hours with others
  const VERY_LARGE = 151;
  const GRID_ROWS = 11;                                      // 08:40 … 18:40
  const HOURS_PER_ROOM = 5 * GRID_ROWS - 2;                  // minus the Friday 12:40–14:30 break
  const data = window.COURSE_DATA;
  const SPRING = window.SPRING;                              // springrooms.html: this page with spring data (js/spring-data.js)
  const PROGRAMS = { first: 'First year', ie: 'IE', cs: 'CS', combined: 'All programs' };
  for (const f of window.SU_PROGRAMS.faculties) for (const g of f.programs) if (!PROGRAMS[g.id]) PROGRAMS[g.id] = g.id.toUpperCase();   // the other programs
  const ask = new URLSearchParams(location.search).get('p');
  const PROG = PROGRAMS[ask] && window.ALGO_ASSIGNMENT[ask] ? ask : (window.ALGO_ASSIGNMENT[A.remember('program', 'ie')] ? A.remember('program', 'ie') : 'ie');
  A.save('program', PROG);                                   // the same choice as on This semester
  const NAME = PROGRAMS[PROG];
  // courses: required + core electives, also area electives, also free electives (the same choice as on This semester)
  const q = new URLSearchParams(location.search);
  const askC = q.get('c') || A.remember('courses', 'core');
  const LEVEL = PROG !== 'first' && ['area', 'free'].includes(askC) && window.ALGO_ASSIGNMENT[`${PROG}_${askC}`] ? askC : 'core';
  const FIRST = PROG === 'first';                            // only the first-year courses
  if (!FIRST && !SPRING) A.save('courses', LEVEL);
  const AREA_ON = LEVEL !== 'core';
  const KEY = AREA_ON ? `${PROG}_${LEVEL}` : PROG;
  // timetable: Gurobi's (default) or the Algorithm's; Algorithm if Gurobi has none for this choice yet
  const HAS_GUROBI = !!window.GUROBI_ASSIGNMENT?.[KEY];
  const SOURCE = HAS_GUROBI && (q.get('t') || A.remember('rooms-source', 'gurobi')) !== 'algo' ? 'gurobi' : 'algo';
  if (HAS_GUROBI) A.save('rooms-source', SOURCE);
  // first-year courses: 'algo' = placed at their Algorithm times, 'su' = kept in SU's rooms at SU's hours
  const FIRST_AT = SPRING ? 'su' : FIRST || !window.ALGO_ASSIGNMENT.first ? 'algo' : (q.get('f') || A.remember('rooms-first', 'algo')) === 'su' ? 'su' : 'algo';
  if (!FIRST && !SPRING) A.save('rooms-first', FIRST_AT);
  // each Combined timetable has its own first year, placed where that timetable leaves big rooms free (first_gurobi_area, ...); else the Algorithm's
  const FIRST_LIST = window.ALGO_ASSIGNMENT[`first${SOURCE === 'gurobi' ? '_gurobi' : ''}${AREA_ON ? `_${LEVEL}` : ''}`] || window.ALGO_ASSIGNMENT[`first${AREA_ON ? `_${LEVEL}` : ''}`];
  // Combined: every class in every room (worked out beforehand by room_model.py), or only the big lectures (worked out here)
  const ALL_DATA = PROG === 'combined' && window.ALL_ROOMS?.[`${SOURCE}${AREA_ON ? `_${LEVEL}` : ''}`];
  const ALL = ALL_DATA && (q.get('v') || A.remember('rooms-what', 'all')) !== 'big' ? ALL_DATA : null;
  if (ALL_DATA) A.save('rooms-what', ALL ? 'all' : 'big');
  const ALGO = SOURCE === 'gurobi' ? window.GUROBI_ASSIGNMENT[KEY].list : window.ALGO_ASSIGNMENT[KEY];
  const SOURCE_NAME = SPRING ? 'our spring' : SOURCE === 'gurobi' ? 'Gurobi' : 'Algorithm';
    const yearOf = (code) => { const d = Number((String(code).match(/\d/) || ['1'])[0]); return d >= 5 ? 'g' : String(Math.max(1, d)); };
  const slots = (text) => text.split(',').map((x) => 'MTWRF'.indexOf(x[0]) * ROWS + Number(x.slice(1)) - 8);   // 'M9' = Mon 09:40

  // ---------- big rooms ----------
  const bigRooms = window.ROOM_DATA.rooms
    .map(([b, code, name, type, seats]) => ({ id: `${b} ${code}`, type, seats }))
    .filter((r) => r.seats >= LARGE)
    .sort((a, b) => b.seats - a.seats || a.id.localeCompare(b.id));
  const isBig = new Map(bigRooms.map((r) => [r.id, r]));

  const who = (code, sec, type) => (type ? { by: '', byAll: '' } : { by: window.SUTeach.short(code, sec), byAll: window.SUTeach.full(code, sec) });   // the lecture's instructors now
  const uses = [];                                         // the kept classes and this program's lectures: other courses are left out on purpose

  // ---------- kept as SU has them: HUM 201/202, SPS 303; with ?f=su also 100-level and lower courses (PHYS 113 is in the timetables) ----------
  const KEPT = (code) => (FIRST_AT === 'su' && /^[A-Z]+ [01]\d\d/.test(code) && code !== 'PHYS 113') || /^(HUM 20[12]|SPS 303)$/.test(code);
  const KIND = { R: 'recitation', L: 'lab', D: 'discussion' };
  for (const c of ALL ? [] : data.courses.filter((x) => KEPT(x.code))) for (const k of c.classes) for (const s of k.sections) {
    const byRoom = new Map();
    for (const m of s.schedule) {
      const room = m.start >= 0 && m.day >= 0 && m.day <= 4 && A.roomOf(data.places[m.place]);
      if (!room || !isBig.has(room.id)) continue;
      byRoom.set(room.id, [...(byRoom.get(room.id) || []), ...Array.from({ length: m.duration }, (_, i) => m.day * ROWS + m.start + i)]);
    }
    for (const [room, hrs] of byRoom) {
      uses.push({
        kept: true, room, slots: hrs.sort((a, b) => a - b), year: yearOf(c.code), students: window.SECTION_QUOTA?.quota[s.crn] || 0,
        label: `${c.code}${s.group === '0' ? '' : ` ${s.group}`}`, name: `${A.courseName(c.code) || c.name}${k.type ? ` (${KIND[k.type] || k.type})` : ''}`, ...who(c.code, s.group, k.type),
      });
    }
  }

  // ---------- the program's lectures with more than 80 students ----------
  const enrolled = (crn) => (window.ENROLMENT.seats[crn] || [0, 0])[1];
  const LECTURES = [];
  for (const c of ALL ? [] : [...ALGO, ...(FIRST_AT === 'algo' && !FIRST ? FIRST_LIST : [])]) {
    const su = data.courses.find((x) => x.code === c.code)?.classes.find((k) => !k.type)?.sections || [];
    const total = su.reduce((t, s) => t + enrolled(s.crn), 0);
    const secs = Object.entries(c.lec);
    for (const [sec, t] of secs) {
      const same = su.find((s) => s.group === sec);         // SU's section with this letter, if there is one
      const students = secs.length === 1 ? total : (same && enrolled(same.crn)) || Math.ceil(total / secs.length);
      if (students >= LARGE) LECTURES.push({ label: `${c.code}${sec && sec !== '0' ? ` ${sec}` : ''}`, name: A.courseName(c.code) || c.code, year: yearOf(c.code), slots: slots(t), students, ...who(c.code, sec) });
    }
  }

  // ---------- assign: a room for each day of a lecture, fewest students without a seat (on the lecture's worse day) ----------
  // Lectures at the same hours have the same free rooms, so the best is simple: on each day the biggest lecture in the
  // biggest free room. Lectures that share only some hours with others (the 4-hour ones) tie such groups together: rooms are
  // tried for them one by one. A lecture keeps one room on both days unless changing rooms seats more students.
  // free[h]: the big rooms free at hour h, one bit each (bit 0 = the biggest)
  const bit = new Map(bigRooms.map((r, i) => [r.id, 1 << i]));
  const free = Array(5 * ROWS).fill((1 << bigRooms.length) - 1);
  for (const u of uses) for (const h of u.slots) free[h] &= ~bit.get(u.room);
  const mark = (room, hrs, on) => { const b = bit.get(room.id); for (const h of hrs) free[h] = on ? free[h] & ~b : free[h] | b; };
  const roomsIn = Array.from({ length: 1 << bigRooms.length }, (_, m) => bigRooms.filter((_r, i) => m & (1 << i)));    // biggest first
  const maskOf = (hrs) => { let m = -1; for (const h of hrs) m &= free[h]; return m; };
  const openAt = (hrs) => roomsIn[maskOf(hrs)];
  const daysOf = (hrs) => [...new Set(hrs.map((h) => Math.floor(h / ROWS)))].map((d) => hrs.filter((h) => Math.floor(h / ROWS) === d));
  const meet = (a, b) => a.some((h) => b.includes(h));
  const seatsOf = (rooms) => Math.min(...rooms.map((r) => r?.seats || 0));
  const lack = (l, seats) => Math.max(0, l.students - seats);
  const groups = new Map();                                // same hours -> its lectures, biggest first
  for (const l of [...LECTURES].sort((a, b) => b.students - a.students)) {
    l.days = daysOf(l.slots);
    const k = l.slots.join(',');
    groups.set(k, [...(groups.get(k) || []), l]);
  }
  const mixed = [];                                        // lectures tried room by room
  for (const [k, g] of [...groups].sort((a, b) => b[1][0].slots.length - a[1][0].slots.length)) {
    if ([...groups].some(([k2, g2]) => k2 !== k && meet(g[0].slots, g2[0].slots))) { mixed.push(...g); groups.delete(k); }
  }
  const noSeat = (list, byDay) => {                        // lists biggest first
    let t = 0;
    for (let i = 0; i < list.length; i++) {
      let seats = Infinity;
      for (const rooms of byDay) seats = Math.min(seats, rooms[i] ? rooms[i].seats : 0);
      t += Math.max(0, list[i].students - seats);
    }
    return t;
  };
  const known = new Map();                                 // group -> rooms free on its days -> its cost (the same ones come back often)
  const groupCost = (g) => {
    if (!known.has(g)) known.set(g, new Map());
    const mine = known.get(g);
    let key = 0;
    for (const hrs of g[0].days) key = key * roomsIn.length + maskOf(hrs);
    if (!mine.has(key)) mine.set(key, noSeat(g, g[0].days.map(openAt)));
    return mine.get(key);
  };
  const allGroups = [...groups.values()];
  const costOf = () => { let t = 0; for (const g of allGroups) t += groupCost(g); return t; };
  const waysFor = (l) => {                                 // every room, or pair of rooms, free for it now: most seats, then no change, then smallest
    const byDay = l.days.map(openAt);
    let ways = [[]];
    for (const rooms of byDay) ways = ways.flatMap((w) => rooms.map((r) => [...w, r]));
    return ways.map((w) => ({ w, lack: lack(l, seatsOf(w)), change: w.some((r) => r !== w[0]) ? 1 : 0, spare: w.reduce((t, r) => t + r.seats, 0) }))
      .sort((a, b) => a.lack - b.lack || a.change - b.change || a.spare - b.spare);
  };
  const put = (l, w, on) => { if (w) w.forEach((r, d) => mark(r, l.days[d], on)); };
  let best = { cost: Infinity, rooms: [] };
  // first a good answer: from several orders, move one lecture at a time while it helps
  for (let turn = 0; turn < Math.max(1, mixed.length); turn++) {
    const now = mixed.map(() => null);
    const order = mixed.map((_, i) => (i + turn) % mixed.length);
    let last = Infinity;
    for (;;) {
      for (const i of order) {
        put(mixed[i], now[i], false);
        let pick = { cost: mixed[i].students + costOf(), w: null };
        for (const x of waysFor(mixed[i])) {
          if (x.lack >= pick.cost) break;
          put(mixed[i], x.w, true);
          const cost = x.lack + costOf();
          put(mixed[i], x.w, false);
          if (cost < pick.cost) pick = { cost, w: x.w };
        }
        now[i] = pick.w;
        put(mixed[i], pick.w, true);
      }
      const cost = costOf() + mixed.reduce((t, l, i) => t + lack(l, now[i] ? seatsOf(now[i]) : 0), 0);
      if (cost < best.cost) best = { cost, rooms: [...now] };
      if (cost >= last) break;
      last = cost;
    }
    mixed.forEach((l, i) => put(l, now[i], false));
  }
  // then every other choice that could still be better, up to a limit that keeps the page quick
  let tries = 0;
  (function tryRooms(i, cost, picked) {
    let bound = cost + costOf();                           // taking more rooms never helps the others
    for (let k = i; k < mixed.length; k++) bound += lack(mixed[k], seatsOf(mixed[k].days.map((hrs) => openAt(hrs)[0])));
    if (bound >= best.cost) return;
    if (i === mixed.length) { best = { cost: bound, rooms: [...picked] }; return; }
    for (const x of [...waysFor(mixed[i]), { w: null, lack: mixed[i].students }]) {
      if (cost + x.lack >= best.cost || tries++ > TRY_LIMIT) break;
      put(mixed[i], x.w, true);
      tryRooms(i + 1, cost + x.lack, [...picked, x.w]);
      put(mixed[i], x.w, false);
    }
  })(0, 0, []);
  // if the limit was reached: take a few lectures out and put each back in its best rooms, in another order; go on from it unless it is much worse
  // (the same "random" order every time, so the page always shows the same rooms)
  let seed = 7;
  const pickOne = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  const now = [...best.rooms];
  let nowCost = best.cost;
  mixed.forEach((l, i) => put(l, now[i], true));
  const lackOf = (i, w) => lack(mixed[i], w ? seatsOf(w) : 0);
  for (let turn = 0; tries > TRY_LIMIT && turn < REPAIRS && best.cost > 0; turn++) {
    const out = new Set();
    const first = pickOne(mixed.length);                   // one lecture and some that meet it
    const near = mixed.map((_, i) => i).filter((i) => i !== first && meet(mixed[i].slots, mixed[first].slots));
    out.add(first);
    for (let k = 2 + pickOne(4); k > 0; k--) out.add(near.length && pickOne(4) ? near[pickOne(near.length)] : pickOne(mixed.length));
    const order = [...out].sort(() => pickOne(3) - 1);
    const old = order.map((i) => now[i]);
    order.forEach((i) => { put(mixed[i], now[i], false); now[i] = null; });
    for (const i of order) {
      let pick = { cost: mixed[i].students + costOf(), w: null };
      for (const x of waysFor(mixed[i])) {
        if (x.lack >= pick.cost) break;
        put(mixed[i], x.w, true);
        const cost = x.lack + costOf() + (pickOne(5) ? 0 : pickOne(12));
        put(mixed[i], x.w, false);
        if (cost < pick.cost) pick = { cost, w: x.w };
      }
      now[i] = pick.w;
      put(mixed[i], pick.w, true);
    }
    const cost = costOf() + now.reduce((t, w, i) => t + lackOf(i, w), 0);
    if (cost <= best.cost + 6) nowCost = cost;             // a little worse is fine for a while: it gets out of dead ends
    else {
      order.forEach((i) => put(mixed[i], now[i], false));
      order.forEach((i, k) => { now[i] = old[k]; put(mixed[i], old[k], true); });
    }
    if (nowCost < best.cost) best = { cost: nowCost, rooms: [...now] };
  }
  mixed.forEach((l, i) => put(l, now[i], false));
  const notPlaced = [];
  const placed = [];                                       // { lecture, rooms: one for each of its days }
  const place = (l, rooms) => {
    if (!rooms || rooms.some((r) => !r)) { notPlaced.push(l); return; }
    placed.push({ l, rooms });
    rooms.forEach((r, d) => mark(r, l.days[d], true));
    const where = l.days.map((hrs, d) => `${A.DAY_NAMES[Math.floor(hrs[0] / ROWS)]} in ${rooms[d].id}`).join(', ');
    for (const room of new Set(rooms)) {
      uses.push({ ...l, room: room.id, slots: l.days.filter((_, d) => rooms[d] === room).flat(), where: new Set(rooms).size > 1 ? where : '' });
    }
  };
  mixed.forEach((l, i) => place(l, best.rooms[i]));
  // the group's total as low as it can be; then as few room changes as possible; then the smallest rooms
  function placeGroup(g) {
    const goal = groupCost(g);
    let found = null;
    let steps = 0;
    const go = (i, byDay, left, changes, picked) => {
      if ((found && changes >= found.changes) || steps++ > 4000) return;
      if (i === g.length) { found = { changes, picked: [...picked] }; return; }
      const l = g[i];
      const rest = g.slice(i + 1);
      const next = (w) => {
        const after = byDay.map((rooms, d) => rooms.filter((r) => r !== w?.[d]));
        const own = lack(l, w ? seatsOf(w) : 0);
        if (own + noSeat(rest, after) <= left) go(i + 1, after, left - own, changes + (w && w.some((r) => r !== w[0]) ? 1 : 0), [...picked, w]);
      };
      [...byDay[0]].reverse().filter((r) => byDay.every((rooms) => rooms.includes(r))).forEach((r) => next(byDay.map(() => r)));
      if (byDay.length > 1) for (const a of [...byDay[0]].reverse()) for (const b of [...byDay[1]].reverse()) if (a !== b) next([a, b]);
      next(null);
    };
    go(0, g[0].days.map(openAt), goal, 0, []);
    g.forEach((l, i) => place(l, found.picked[i]));
  }
  for (const g of groups.values()) placeGroup(g);
  const short = placed.map(({ l, rooms }) => ({ ...l, room: rooms.reduce((a, b) => (b.seats < a.seats ? b : a)).id })).filter((l) => l.students > isBig.get(l.room).seats)
    .sort((a, b) => (b.students - isBig.get(b.room).seats) - (a.students - isBig.get(a.room).seats));
  const moving = placed.filter(({ rooms }) => new Set(rooms).size > 1);

  // ---------- page ----------
  $('#program').innerHTML = Object.entries(PROGRAMS).filter(([p]) => window.ALGO_ASSIGNMENT[p])
    .map(([p, l]) => `<a href="?p=${p}&c=${LEVEL}"${p === PROG ? ' aria-current="true"' : ''}>${p === 'combined' ? 'Combined' : l}</a>`).join('');
  $('#courses').hidden = FIRST;
  $('#courses').innerHTML = FIRST ? '' : [['core', 'Required + core electives'], ['area', '+ Area electives'], ['free', '+ Free electives']].filter(([c]) => c === 'core' || window.ALGO_ASSIGNMENT[`${PROG}_${c}`])
    .map(([c, l]) => `<a href="?p=${PROG}&c=${c}"${c === LEVEL ? ' aria-current="true"' : ''}>${l}</a>`).join('');
  $('#source').innerHTML = [['gurobi', 'Gurobi timetable'], ['algo', 'Algorithm timetable']]
    .map(([t, l]) => (t === 'gurobi' && !HAS_GUROBI ? `<span class="muted small">Gurobi: not run yet</span>` : `<a href="?p=${PROG}&c=${LEVEL}&t=${t}"${t === SOURCE ? ' aria-current="true"' : ''}>${l}</a>`)).join('');
  $('#source').hidden = !!SPRING;                            // spring has one timetable, with first year as at SU
  $('#first').hidden = FIRST || !!ALL || !!SPRING;                       // All classes: first year is always the Algorithm's
  $('#first').innerHTML = FIRST ? '' : [['algo', 'First year: Algorithm'], ['su', 'First year: as at SU']]
    .map(([f, l]) => `<a href="?p=${PROG}&c=${LEVEL}&f=${f}"${f === FIRST_AT ? ' aria-current="true"' : ''}>${l}</a>`).join('');
  $('#what').hidden = !ALL_DATA;
  $('#what').innerHTML = !ALL_DATA ? '' : [['all', 'All classes, all rooms'], ['big', 'Big lectures only']]
    .map(([v, l]) => `<a href="?p=${PROG}&c=${LEVEL}&v=${v}"${(v === 'all') === !!ALL ? ' aria-current="true"' : ''}>${l}</a>`).join('');
  document.querySelectorAll('.only-big').forEach((x) => { x.hidden = !!ALL; });
  document.querySelectorAll('.only-all').forEach((x) => { x.hidden = !ALL; });
  document.querySelectorAll('.first-at').forEach((x) => { x.textContent = FIRST ? '' : FIRST_AT === 'su' ? "First-year courses keep SU's rooms and hours (grey)." : `First-year courses are placed too (green), at Algorithm times made to fit around the big rooms the Combined ${SOURCE_NAME} timetable uses.`; });
  document.querySelectorAll('.source-name').forEach((x) => { x.textContent = SOURCE_NAME; });
  document.querySelectorAll('.prog-name').forEach((x) => { x.textContent = NAME; });
  document.querySelectorAll('.prog-own').forEach((x) => { x.textContent = FIRST ? 'First-year courses\'' : PROG === 'combined' ? "All programs'" : `${NAME}'s`; });
  const state = { view: A.remember('roomassign-view', 'week') };
  const isBreak = (d, r) => d === 4 && (r === 4 || r === 5);
  const chip = (s, room) => `<span class="wk-chip ${s.kept ? 'kept' : `y${s.year}`}${!s.kept && s.students > room.seats ? ' oq' : ''}">${esc(s.label)}${s.by ? `<small>${esc(s.by)}</small>` : ''}</span>`;
  function weekGrid(room, own) {
    let html = '<div class="wk"><div class="wk-h"></div>' + A.DAY_NAMES.map((d) => `<div class="wk-h">${d}</div>`).join('');
    for (let r = 0; r < GRID_ROWS; r++) {
      html += `<div class="wk-t">${A.rowStart(r)}</div>`;
      for (let d = 0; d < 5; d++) {
        const here = own.filter((s) => s.slots.includes(d * ROWS + r));
        const tip = `<b>${room.id} · ${A.DAY_NAMES[d]} ${A.rowStart(r)}–${A.rowEnd(r)}</b><br>`
          + (here.length ? here.map((s) => `${esc(s.label)} · ${s.kept ? `stays as at SU${s.students ? `, quota ${s.students}` : ''}` : `${s.students} students${s.where ? ` · ${esc(s.where)}` : ''}`} · ${esc(s.name)}${s.byAll ? ` · ${esc(s.byAll)}` : ''}`).join('<br>') : 'Free');
        html += `<div class="wk-c ${here.length > 1 && !(SPRING && here.every((s) => s.kept)) ? 'over' : here.length ? 'some' : isBreak(d, r) ? 'brk' : ''}" data-tip="${esc(tip)}">`
          + (isBreak(d, r) && !here.length ? '<span class="wk-brk">break</span>' : '') + here.map((s) => chip(s, room)).join('') + '</div>';
      }
    }
    return html + '</div>';
  }
  function render() {
    A.save('roomassign-view', state.view);
    $('#view').innerHTML = [['week', 'Week grid'], ['list', 'List']]
      .map(([id, label]) => `<button type="button" data-view="${id}" aria-pressed="${id === state.view}">${label}</button>`).join('');
    $('#tiles').innerHTML = `
      <div class="tile"><b>${bigRooms.length}</b><span>big rooms (${LARGE}+ seats)</span></div>
      <div class="tile"><b>${LECTURES.length}</b><span>${PROG === 'combined' ? 'All programs\'' : NAME} lectures with ${LARGE}+ students (${SOURCE_NAME}${LEVEL === 'free' ? ', with area and free electives' : AREA_ON ? ', with area electives' : ''})${FIRST_AT === 'algo' && !FIRST ? ', and of first year' : ''}</span></div>
      <div class="tile"><b>${placed.length - short.length}</b><span>in a big room with a seat for everyone</span></div>
      <div class="tile"><b>${short.length}</b><span>in a big room that is too small</span></div>
      <div class="tile"><b>${notPlaced.length}</b><span>no big room free</span></div>
      <div class="tile" id="no-seat"><b>${best.cost}</b><span>students without a seat</span></div>
      <div class="tile"><b>${moving.length}</b><span>lectures in a different room on their other day</span></div>`;
    $('#missing').innerHTML = (notPlaced.length ? `<div class="ra-miss"><b>No big room free:</b><ul>${notPlaced.map((l) => `<li>${esc(l.label)} · ${l.students} students · ${esc(A.slotsLabel(l.slots))}</li>`).join('')}</ul></div>` : '')
      + (short.length ? `<div class="ra-miss"><b>Room too small:</b><ul>${short.map((l) => `<li>${esc(l.label)} · ${l.students} students in ${esc(l.room)} (${isBig.get(l.room).seats} seats) · ${esc(A.slotsLabel(l.slots))}</li>`).join('')}</ul></div>` : '');
    $('#rooms').innerHTML = bigRooms.map((room) => {
      const own = uses.filter((s) => s.room === room.id).sort((a, b) => a.slots[0] - b.slots[0]);
      const hours = own.reduce((h, s) => h + s.slots.length, 0);
      const cat = room.seats >= VERY_LARGE ? '<span class="br-cat vl">Very large</span>' : '<span class="br-cat l">Large</span>';
      const rows = own.map((s) => `<tr><td class="nowrap"><span class="yr-dot ${s.kept ? 'kept' : `y${s.year}`}"></span><b>${esc(s.label)}</b></td>
          <td class="c-name cname">${esc(s.name)}${s.where ? ` <span class="small muted">${esc(s.where)}</span>` : ''}</td><td class="c-who small">${esc(s.byAll)}</td><td class="num">${s.kept ? 'as at SU' : s.students}</td>
          <td class="c-time small">${esc(A.slotsLabel(s.slots))}</td></tr>`).join('');
      return `<section class="card br-card">
        <div class="br-head"><h3 class="br-name">${esc(room.id)} <small>${room.seats} seats · ${esc(room.type)}</small></h3>${cat}
          <span class="br-count">${own.filter((s) => !s.kept).length} placed, ${own.filter((s) => s.kept).length} kept</span></div>
        <div class="br-hours"><span>Hours in use a week:</span>
          <span class="meter"><i style="width:${Math.min(100, Math.round((hours / HOURS_PER_ROOM) * 100))}%"></i></span>
          <b>${hours} h</b><span>of ${HOURS_PER_ROOM} h</span></div>
        ${state.view === 'week' ? weekGrid(room, own) : own.length ? `<div class="table-wrap" style="border:0;border-radius:0"><table class="data">
          <thead><tr><th>Class</th><th class="c-name">Course name</th><th class="c-who">Instructor</th><th class="num">Students</th><th class="c-time">Time</th></tr></thead><tbody>${rows}</tbody></table></div>`
          : '<p class="br-empty">Nothing held here.</p>'}
      </section>`;
    }).join('');
  }
  $('#view').addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) { state.view = b.dataset.view; if (!ALL) render(); } });
  A.tip(document.querySelector('main'));
  if (ALL) startAll(); else render();

  // ---------- Combined, all classes: rooms from room_model.py ----------
  function startAll() {
    const SHORT = { recitation: 'rec', lab: 'lab', discussion: 'disc', group: 'group' };
    const seats = new Map(window.ROOM_DATA.rooms.map(([b, code, name, type, n]) => [`${b} ${code}`, { id: `${b} ${code}`, building: b, name, type, seats: n }]));
    for (const id of ALL.extra) seats.set(id, { id, building: 'Other', name: '', type: 'not in the room list', seats: 0 });
    const label = ([code, sec, kind]) => `${code}${sec ? ` ${sec}` : ''}${kind ? ` ${SHORT[kind]}` : ''}`;
    const all = [];                                        // one entry for each room a class is in
    const add = (row, kept) => {
      const [code, , , students, times, rooms] = row;
      const hrs = slots(times).sort((a, b) => a - b);
      const days = daysOf(hrs);
      const where = new Set(rooms).size > 1 ? days.map((d, i) => `${A.DAY_NAMES[Math.floor(d[0] / ROWS)]} in ${rooms[i] || 'no room'}`).join(', ') : '';
      for (const id of new Set(rooms.filter(Boolean))) {
        const kind = row[2] ? ` (${row[2]})` : '';
        all.push({ kept, code, room: id, slots: kept ? hrs : days.filter((_, i) => rooms[i] === id).flat(), year: yearOf(code), students, label: label(row), name: `${A.courseName(code) || code}${kind}`, where, ...who(code, row[1], row[2]) });
      }
    };
    ALL.rows.forEach((r) => add(r, false));
    ALL.kept.forEach((r) => add(r, true));
    const cap = (r) => Math.min(...r[5].map((id) => (id ? seats.get(id).seats || Infinity : 0)));
    const none = ALL.rows.filter((r) => cap(r) === 0);
    const small = ALL.rows.filter((r) => cap(r) > 0 && cap(r) < r[3]).sort((a, b) => (b[3] - cap(b)) - (a[3] - cap(a)));
    const used = new Set(all.map((s) => s.room));
    const list = (rows, more) => rows.map((r) => `<li>${esc(label(r))} · ${r[3]} students${more(r)} · ${esc(A.slotsLabel(slots(r[4]).sort((a, b) => a - b)))}</li>`).join('');
    const box = (title, rows, more, open) => (rows.length ? `<details class="ra-miss"${open ? ' open' : ''}><summary><b>${title} (${rows.length})</b></summary><ul>${list(rows, more)}</ul></details>` : '');
    const labs = (r) => (r[7] ? `, needs ${esc(r[7].join(' or '))}` : '');
    $('#tiles').innerHTML = [[ALL.rows.length, `classes: lectures, recitations and labs (${SPRING ? 'first year as at SU, not counted' : `${SOURCE_NAME}, and first year`})`], [`${used.size} of ${seats.size}`, 'rooms used'],
      [ALL.rows.length - none.length - small.length, 'in a room with a seat for everyone'], [small.length, 'in a room that is too small'], [none.length, 'no room free'],
      [ALL.noSeat, `students without a seat${ALL.optimal ? ' (proven: no other rooms do better)' : ` (at least ${ALL.atLeast})`}`]]
      .map(([n, t]) => `<div class="tile"><b>${n}</b><span>${t}</span></div>`).join('');
    $('#missing').innerHTML = box(`No room free`, none, labs, true) + box('Room too small', small, (r) => ` in ${esc([...new Set(r[5])].join(' and '))} (${cap(r)} seats)`, false)
      + box('SU gives these no room, so they are left out', ALL.none, () => '', false);
    const buildings = ['FASS', 'FENS', 'SBS', 'UC', ...(ALL.extra.length ? ['Other'] : [])];
    const view = { building: A.remember('rooms-building', 'FASS'), find: '' };
    if (!buildings.includes(view.building)) view.building = 'FASS';
    const plain = (t) => t.toLocaleUpperCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/İ/g, 'I');       // Kılıç = KILIC
    const draw = () => {
      A.save('roomassign-view', state.view); A.save('rooms-building', view.building);
      $('#view').innerHTML = [['week', 'Week grid'], ['list', 'List']].map(([id, l]) => `<button type="button" data-view="${id}" aria-pressed="${id === state.view}">${l}</button>`).join('');
      $('#building').innerHTML = buildings.map((b) => `<button type="button" data-b="${b}" aria-pressed="${!view.find && b === view.building}">${b}</button>`).join('');
      const has = (s) => s.label.toUpperCase().startsWith(view.find) || s.room.toUpperCase().includes(view.find) || plain(s.byAll).includes(plain(view.find));
      const rooms = [...seats.values()].filter((r) => (view.find ? all.some((s) => s.room === r.id && has(s)) : r.building === view.building && used.has(r.id)))
        .sort((a, b) => b.seats - a.seats || a.id.localeCompare(b.id));
      const idle = view.find ? [] : [...seats.values()].filter((r) => r.building === view.building && !used.has(r.id));
      $('#rooms').innerHTML = (rooms.map((room) => {
        const own = all.filter((s) => s.room === room.id).sort((a, b) => a.slots[0] - b.slots[0]);
        const hours = own.reduce((h, s) => h + s.slots.length, 0);
        const rows = own.map((s) => `<tr${view.find && has(s) ? ' class="hit"' : ''}><td class="nowrap"><span class="yr-dot ${s.kept ? 'kept' : `y${s.year}`}"></span><b>${esc(s.label)}</b></td>
          <td class="c-name cname">${esc(s.name)}${s.where ? ` <span class="small muted">${esc(s.where)}</span>` : ''}</td><td class="c-who small">${esc(s.byAll)}</td><td class="num">${s.kept ? 'as at SU' : s.students}</td><td class="c-time small">${esc(A.slotsLabel(s.slots))}</td></tr>`).join('');
        return `<section class="card br-card"><div class="br-head"><h3 class="br-name">${esc(room.id)} <small>${room.seats ? `${room.seats} seats · ` : ''}${esc(room.type)}</small></h3><span class="br-count">${own.length} classes</span></div>
          <div class="br-hours"><span>Hours in use a week:</span><span class="meter"><i style="width:${Math.min(100, Math.round((hours / HOURS_PER_ROOM) * 100))}%"></i></span><b>${hours} h</b><span>of ${HOURS_PER_ROOM} h</span></div>
          ${state.view === 'week' ? weekGrid(room.seats ? room : { ...room, seats: Infinity }, own) : `<div class="table-wrap" style="border:0;border-radius:0"><table class="data"><thead><tr><th>Class</th><th class="c-name">Course name</th><th class="c-who">Instructor</th><th class="num">Students</th><th class="c-time">Time</th></tr></thead><tbody>${rows}</tbody></table></div>`}</section>`;
      }).join('') || '<p class="br-empty">Nothing found.</p>') + (idle.length ? `<p class="small muted">Not used: ${esc(idle.map((r) => r.id).join(', '))}.</p>` : '');
    };
    $('#building').addEventListener('click', (e) => { const b = e.target.closest('[data-b]'); if (b) { view.building = b.dataset.b; view.find = ''; $('#find').value = ''; draw(); } });
    $('#find').addEventListener('input', () => { view.find = $('#find').value.trim().toUpperCase(); draw(); });
    $('#view').addEventListener('click', (e) => { if (e.target.closest('[data-view]')) draw(); });
    draw();
  }
})();
