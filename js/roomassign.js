/* Room assignment tab: the big rooms (81+ seats), laid out like the Big rooms tab, with a program's (?p=cs, ?p=combined, ...) lectures of the
   Gurobi timetable (data/gurobi-<p>.js; ?t=algo: the Algorithm timetable, data/algo-<p>.js) placed in them; ?c=area: with area electives, ?c=free: also free electives. Only lectures with more than 80 students need a big room;
   recitations and labs fit in normal rooms. Other courses are left out: this is a picture of IE's lectures only.
   First-year courses keep SU's own rooms and hours (so do HUM 201/202 and SPS 303, which the timetables keep at SU's hours):
   those hours are taken before anything is placed. The rest is placed so that the fewest students are left without a seat. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const { esc, ROWS } = A;
  const $ = (sel) => document.querySelector(sel);
  const LARGE = 81;
  const VERY_LARGE = 151;
  const GRID_ROWS = 11;                                      // 08:40 … 18:40
  const HOURS_PER_ROOM = 5 * GRID_ROWS - 2;                  // minus the Friday 12:40–14:30 break
  const data = window.COURSE_DATA;
  const PROGRAMS = { ie: 'IE', cs: 'CS', combined: 'All programs' };
  for (const f of window.SU_PROGRAMS.faculties) for (const g of f.programs) if (!PROGRAMS[g.id]) PROGRAMS[g.id] = g.id.toUpperCase();   // the other programs
  const ask = new URLSearchParams(location.search).get('p');
  const PROG = PROGRAMS[ask] && window.ALGO_ASSIGNMENT[ask] ? ask : (window.ALGO_ASSIGNMENT[A.remember('program', 'ie')] ? A.remember('program', 'ie') : 'ie');
  A.save('program', PROG);                                   // the same choice as on This semester
  const NAME = PROGRAMS[PROG];
  // courses: required + core electives, also area electives, also free electives (the same choice as on This semester)
  const q = new URLSearchParams(location.search);
  const askC = q.get('c') || A.remember('courses', 'core');
  const LEVEL = ['area', 'free'].includes(askC) && window.ALGO_ASSIGNMENT[`${PROG}_${askC}`] ? askC : 'core';
  A.save('courses', LEVEL);
  const AREA_ON = LEVEL !== 'core';
  const KEY = AREA_ON ? `${PROG}_${LEVEL}` : PROG;
  // timetable: Gurobi's (default) or the Algorithm's; Algorithm if Gurobi has none for this choice yet
  const HAS_GUROBI = !!window.GUROBI_ASSIGNMENT?.[KEY];
  const SOURCE = HAS_GUROBI && (q.get('t') || A.remember('rooms-source', 'gurobi')) !== 'algo' ? 'gurobi' : 'algo';
  if (HAS_GUROBI) A.save('rooms-source', SOURCE);
  const ALGO = SOURCE === 'gurobi' ? window.GUROBI_ASSIGNMENT[KEY].list : window.ALGO_ASSIGNMENT[KEY];
  const SOURCE_NAME = SOURCE === 'gurobi' ? 'Gurobi' : 'Algorithm';
    const yearOf = (code) => { const d = Number((String(code).match(/\d/) || ['1'])[0]); return d >= 5 ? 'g' : String(Math.max(1, d)); };
  const slots = (text) => text.split(',').map((x) => 'MTWRF'.indexOf(x[0]) * ROWS + Number(x.slice(1)) - 8);   // 'M9' = Mon 09:40

  // ---------- big rooms ----------
  const bigRooms = window.ROOM_DATA.rooms
    .map(([b, code, name, type, seats]) => ({ id: `${b} ${code}`, type, seats }))
    .filter((r) => r.seats >= LARGE)
    .sort((a, b) => b.seats - a.seats || a.id.localeCompare(b.id));
  const isBig = new Map(bigRooms.map((r) => [r.id, r]));

  const uses = [];                                         // the kept classes and this program's lectures: other courses are left out on purpose

  // ---------- kept as SU has them: 100-level and lower courses, HUM 201/202, SPS 303 (PHYS 113 is in the timetables) ----------
  const KEPT = (code) => (/^[A-Z]+ [01]\d\d/.test(code) && code !== 'PHYS 113') || /^(HUM 20[12]|SPS 303)$/.test(code);
  const KIND = { R: 'recitation', L: 'lab', D: 'discussion' };
  for (const c of data.courses.filter((x) => KEPT(x.code))) for (const k of c.classes) for (const s of k.sections) {
    const byRoom = new Map();
    for (const m of s.schedule) {
      const room = m.start >= 0 && m.day >= 0 && m.day <= 4 && A.roomOf(data.places[m.place]);
      if (!room || !isBig.has(room.id)) continue;
      byRoom.set(room.id, [...(byRoom.get(room.id) || []), ...Array.from({ length: m.duration }, (_, i) => m.day * ROWS + m.start + i)]);
    }
    for (const [room, hrs] of byRoom) {
      uses.push({
        kept: true, room, slots: hrs.sort((a, b) => a - b), year: yearOf(c.code), students: window.SECTION_QUOTA?.quota[s.crn] || 0,
        label: `${c.code}${s.group === '0' ? '' : ` ${s.group}`}`, name: `${A.courseName(c.code) || c.name}${k.type ? ` (${KIND[k.type] || k.type})` : ''}`,
      });
    }
  }

  // ---------- the program's lectures with more than 80 students ----------
  const enrolled = (crn) => (window.ENROLMENT.seats[crn] || [0, 0])[1];
  const LECTURES = [];
  for (const c of ALGO) {
    const su = data.courses.find((x) => x.code === c.code)?.classes.find((k) => !k.type)?.sections || [];
    const total = su.reduce((t, s) => t + enrolled(s.crn), 0);
    const secs = Object.entries(c.lec);
    for (const [sec, t] of secs) {
      const same = su.find((s) => s.group === sec);         // SU's section with this letter, if there is one
      const students = secs.length === 1 ? total : (same && enrolled(same.crn)) || Math.ceil(total / secs.length);
      if (students >= LARGE) LECTURES.push({ label: `${c.code}${sec ? ` ${sec}` : ''}`, name: A.courseName(c.code) || c.code, year: yearOf(c.code), slots: slots(t), students });
    }
  }

  // ---------- assign: one room for all hours of a lecture, fewest students without a seat ----------
  // Lectures at the same hours have the same free rooms, so the best is simple: biggest lecture in the biggest free room.
  // Lectures that share only some hours with others (the 4-hour ones) tie such groups together: every room is tried for them.
  const taken = new Set(uses.flatMap((u) => u.slots.map((h) => `${u.room}|${h}`)));
  const isFree = (room, hrs) => !hrs.some((h) => taken.has(`${room.id}|${h}`));
  const mark = (room, hrs, on) => hrs.forEach((h) => (on ? taken.add(`${room.id}|${h}`) : taken.delete(`${room.id}|${h}`)));
  const meet = (a, b) => a.some((h) => b.includes(h));
  const groups = new Map();                                // same hours -> its lectures, biggest first
  for (const l of [...LECTURES].sort((a, b) => b.students - a.students)) {
    const k = l.slots.join(',');
    groups.set(k, [...(groups.get(k) || []), l]);
  }
  const mixed = [];                                        // lectures tried in every room
  for (const [k, g] of [...groups].sort((a, b) => b[1][0].slots.length - a[1][0].slots.length)) {
    if ([...groups].some(([k2, g2]) => k2 !== k && meet(g[0].slots, g2[0].slots))) { mixed.push(...g); groups.delete(k); }
  }
  const noSeat = (list, rooms) => list.reduce((t, l, i) => t + Math.max(0, l.students - (rooms[i]?.seats || 0)), 0);   // both biggest first
  const groupCost = (g) => noSeat(g, bigRooms.filter((r) => isFree(r, g[0].slots)));
  const totalCost = () => [...groups.values()].reduce((t, g) => t + groupCost(g), 0);
  let best = { cost: Infinity, rooms: [] };
  (function tryRooms(i, cost, rooms) {
    if (cost + totalCost() >= best.cost) return;           // taking more rooms never helps the others
    if (i === mixed.length) { best = { cost: cost + totalCost(), rooms: [...rooms] }; return; }
    const l = mixed[i];
    const open = bigRooms.filter((r) => isFree(r, l.slots));
    const fit = [...open.filter((r) => r.seats >= l.students).reverse(), ...open.filter((r) => r.seats < l.students)];   // smallest that seats all first
    for (const r of [...fit, null]) {
      if (r) mark(r, l.slots, true);
      tryRooms(i + 1, cost + Math.max(0, l.students - (r?.seats || 0)), [...rooms, r]);
      if (r) mark(r, l.slots, false);
    }
  })(0, 0, []);
  const notPlaced = [];
  const place = (l, room) => { if (room) { mark(room, l.slots, true); uses.push({ ...l, room: room.id }); } else notPlaced.push(l); };
  mixed.forEach((l, i) => place(l, best.rooms[i]));
  for (const g of groups.values()) {
    let rooms = bigRooms.filter((r) => isFree(r, g[0].slots));
    g.forEach((l, i) => {                                  // the smallest room that leaves the group's total as low as it can be
      const goal = noSeat(g.slice(i), rooms);
      const room = [...rooms].reverse().find((r) => Math.max(0, l.students - r.seats) + noSeat(g.slice(i + 1), rooms.filter((x) => x !== r)) === goal);
      rooms = rooms.filter((r) => r !== room);
      place(l, room);
    });
  }
  const short = uses.filter((u) => !u.kept && u.students > isBig.get(u.room).seats).sort((a, b) => (b.students - isBig.get(b.room).seats) - (a.students - isBig.get(a.room).seats));

  // ---------- page ----------
  $('#program').innerHTML = Object.entries(PROGRAMS).filter(([p]) => window.ALGO_ASSIGNMENT[p])
    .map(([p, l]) => `<a href="?p=${p}&c=${LEVEL}"${p === PROG ? ' aria-current="true"' : ''}>${p === 'combined' ? 'Combined' : l}</a>`).join('');
  $('#courses').innerHTML = [['core', 'Required + core electives'], ['area', '+ Area electives'], ['free', '+ Free electives']].filter(([c]) => c === 'core' || window.ALGO_ASSIGNMENT[`${PROG}_${c}`])
    .map(([c, l]) => `<a href="?p=${PROG}&c=${c}"${c === LEVEL ? ' aria-current="true"' : ''}>${l}</a>`).join('');
  $('#source').innerHTML = [['gurobi', 'Gurobi timetable'], ['algo', 'Algorithm timetable']]
    .map(([t, l]) => (t === 'gurobi' && !HAS_GUROBI ? `<span class="muted small">Gurobi: not run yet</span>` : `<a href="?p=${PROG}&c=${LEVEL}&t=${t}"${t === SOURCE ? ' aria-current="true"' : ''}>${l}</a>`)).join('');
  document.querySelectorAll('.source-name').forEach((x) => { x.textContent = SOURCE_NAME; });
  document.querySelectorAll('.prog-name').forEach((x) => { x.textContent = NAME; });
  document.querySelectorAll('.prog-own').forEach((x) => { x.textContent = PROG === 'combined' ? "All programs'" : `${NAME}'s`; });
  const state = { view: A.remember('roomassign-view', 'week') };
  const isBreak = (d, r) => d === 4 && (r === 4 || r === 5);
  const chip = (s, room) => `<span class="wk-chip ${s.kept ? 'kept' : `y${s.year}`}${!s.kept && s.students > room.seats ? ' oq' : ''}">${esc(s.label)}</span>`;
  function weekGrid(room, own) {
    let html = '<div class="wk"><div class="wk-h"></div>' + A.DAY_NAMES.map((d) => `<div class="wk-h">${d}</div>`).join('');
    for (let r = 0; r < GRID_ROWS; r++) {
      html += `<div class="wk-t">${A.rowStart(r)}</div>`;
      for (let d = 0; d < 5; d++) {
        const here = own.filter((s) => s.slots.includes(d * ROWS + r));
        const tip = `<b>${room.id} · ${A.DAY_NAMES[d]} ${A.rowStart(r)}–${A.rowEnd(r)}</b><br>`
          + (here.length ? here.map((s) => `${esc(s.label)} · ${s.kept ? `stays as at SU${s.students ? `, quota ${s.students}` : ''}` : `${s.students} students`} · ${esc(s.name)}`).join('<br>') : 'Free');
        html += `<div class="wk-c ${here.length > 1 ? 'over' : here.length ? 'some' : isBreak(d, r) ? 'brk' : ''}" data-tip="${esc(tip)}">`
          + (isBreak(d, r) && !here.length ? '<span class="wk-brk">break</span>' : '') + here.map((s) => chip(s, room)).join('') + '</div>';
      }
    }
    return html + '</div>';
  }
  function render() {
    A.save('roomassign-view', state.view);
    $('#view').innerHTML = [['week', 'Week grid'], ['list', 'List']]
      .map(([id, label]) => `<button type="button" data-view="${id}" aria-pressed="${id === state.view}">${label}</button>`).join('');
    const placed = LECTURES.length - notPlaced.length;
    $('#tiles').innerHTML = `
      <div class="tile"><b>${bigRooms.length}</b><span>big rooms (${LARGE}+ seats)</span></div>
      <div class="tile"><b>${LECTURES.length}</b><span>${PROG === 'combined' ? 'All programs\'' : NAME} lectures with ${LARGE}+ students (${SOURCE_NAME}${LEVEL === 'free' ? ', with area and free electives' : AREA_ON ? ', with area electives' : ''})</span></div>
      <div class="tile"><b>${placed - short.length}</b><span>in a big room with a seat for everyone</span></div>
      <div class="tile"><b>${short.length}</b><span>in a big room that is too small</span></div>
      <div class="tile"><b>${notPlaced.length}</b><span>no big room free</span></div>
      <div class="tile" id="no-seat"><b>${best.cost}</b><span>students without a seat</span></div>`;
    $('#missing').innerHTML = (notPlaced.length ? `<div class="ra-miss"><b>No big room free:</b><ul>${notPlaced.map((l) => `<li>${esc(l.label)} · ${l.students} students · ${esc(A.slotsLabel(l.slots))}</li>`).join('')}</ul></div>` : '')
      + (short.length ? `<div class="ra-miss"><b>Room too small:</b><ul>${short.map((l) => `<li>${esc(l.label)} · ${l.students} students in ${esc(l.room)} (${isBig.get(l.room).seats} seats) · ${esc(A.slotsLabel(l.slots))}</li>`).join('')}</ul></div>` : '');
    $('#rooms').innerHTML = bigRooms.map((room) => {
      const own = uses.filter((s) => s.room === room.id).sort((a, b) => a.slots[0] - b.slots[0]);
      const hours = own.reduce((h, s) => h + s.slots.length, 0);
      const cat = room.seats >= VERY_LARGE ? '<span class="br-cat vl">Very large</span>' : '<span class="br-cat l">Large</span>';
      const rows = own.map((s) => `<tr><td class="nowrap"><span class="yr-dot ${s.kept ? 'kept' : `y${s.year}`}"></span><b>${esc(s.label)}</b></td>
          <td class="c-name cname">${esc(s.name)}</td><td class="num">${s.kept ? 'as at SU' : s.students}</td>
          <td class="c-time small">${esc(A.slotsLabel(s.slots))}</td></tr>`).join('');
      return `<section class="card br-card">
        <div class="br-head"><h3 class="br-name">${esc(room.id)} <small>${room.seats} seats · ${esc(room.type)}</small></h3>${cat}
          <span class="br-count">${own.filter((s) => !s.kept).length} placed, ${own.filter((s) => s.kept).length} kept</span></div>
        <div class="br-hours"><span>Hours in use a week:</span>
          <span class="meter"><i style="width:${Math.min(100, Math.round((hours / HOURS_PER_ROOM) * 100))}%"></i></span>
          <b>${hours} h</b><span>of ${HOURS_PER_ROOM} h</span></div>
        ${state.view === 'week' ? weekGrid(room, own) : own.length ? `<div class="table-wrap" style="border:0;border-radius:0"><table class="data">
          <thead><tr><th>Class</th><th class="c-name">Course name</th><th class="num">Students</th><th class="c-time">Time</th></tr></thead><tbody>${rows}</tbody></table></div>`
          : '<p class="br-empty">Nothing held here.</p>'}
      </section>`;
    }).join('');
  }
  $('#view').addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) { state.view = b.dataset.view; render(); } });
  A.tip(document.querySelector('main'));
  render();
})();
