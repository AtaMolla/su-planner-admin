/* Room assignment tab: the big rooms (81+ seats), laid out like the Big rooms tab, with a program's (?p=cs, ?p=combined, ...) lectures of the
   Gurobi timetable (data/gurobi-<p>.js; ?t=algo: the Algorithm timetable, data/algo-<p>.js) placed in them; ?c=area: with area electives, ?c=free: also free electives. Only lectures with more than 80 students need a big room;
   recitations and labs fit in normal rooms. Other courses are left out: this is a picture of IE's lectures only.
   Biggest lecture first; each takes the smallest big room that is free at all its hours and seats its students. */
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

  const uses = [];                                         // only this program's lectures: other courses are left out on purpose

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

  // ---------- assign: biggest first, smallest big room free at all its hours ----------
  const free = (room, hrs) => !uses.some((u) => u.room === room.id && u.slots.some((h) => hrs.includes(h)));
  const notPlaced = [];
  for (const l of [...LECTURES].sort((a, b) => b.students - a.students)) {
    const open = bigRooms.filter((r) => free(r, l.slots)).sort((a, b) => a.seats - b.seats);
    const room = open.find((r) => r.seats >= l.students) || open[open.length - 1];   // else the biggest free one
    if (!room) { notPlaced.push(l); continue; }
    uses.push({ ...l, room: room.id });
  }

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
  const chip = (s, room) => `<span class="wk-chip y${s.year}${s.students > room.seats ? ' oq' : ''}">${esc(s.label)}</span>`;
  function weekGrid(room, own) {
    let html = '<div class="wk"><div class="wk-h"></div>' + A.DAY_NAMES.map((d) => `<div class="wk-h">${d}</div>`).join('');
    for (let r = 0; r < GRID_ROWS; r++) {
      html += `<div class="wk-t">${A.rowStart(r)}</div>`;
      for (let d = 0; d < 5; d++) {
        const here = own.filter((s) => s.slots.includes(d * ROWS + r));
        const tip = `<b>${room.id} · ${A.DAY_NAMES[d]} ${A.rowStart(r)}–${A.rowEnd(r)}</b><br>`
          + (here.length ? here.map((s) => `${esc(s.label)} · ${s.students} students · ${esc(s.name)}`).join('<br>') : 'Free');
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
      <div class="tile"><b>${placed}</b><span>placed in a big room</span></div>
      <div class="tile"><b>${notPlaced.length}</b><span>no big room free</span></div>`;
    $('#missing').innerHTML = notPlaced.length ? `<div class="ra-miss"><b>No big room free:</b><ul>${notPlaced.map((l) => `<li>${esc(l.label)} · ${l.students} students · ${esc(A.slotsLabel(l.slots))}</li>`).join('')}</ul></div>` : '';
    $('#rooms').innerHTML = bigRooms.map((room) => {
      const own = uses.filter((s) => s.room === room.id).sort((a, b) => a.slots[0] - b.slots[0]);
      const hours = own.reduce((h, s) => h + s.slots.length, 0);
      const cat = room.seats >= VERY_LARGE ? '<span class="br-cat vl">Very large</span>' : '<span class="br-cat l">Large</span>';
      const rows = own.map((s) => `<tr><td class="nowrap"><span class="yr-dot y${s.year}"></span><b>${esc(s.label)}</b></td>
          <td class="c-name cname">${esc(s.name)}</td><td class="num">${s.students}</td>
          <td class="c-time small">${esc(A.slotsLabel(s.slots))}</td></tr>`).join('');
      return `<section class="card br-card">
        <div class="br-head"><h3 class="br-name">${esc(room.id)} <small>${room.seats} seats · ${esc(room.type)}</small></h3>${cat}
          <span class="br-count">${own.length} lecture${own.length === 1 ? '' : 's'}</span></div>
        <div class="br-hours"><span>Hours in use a week:</span>
          <span class="meter"><i style="width:${Math.min(100, Math.round((hours / HOURS_PER_ROOM) * 100))}%"></i></span>
          <b>${hours} h</b><span>of ${HOURS_PER_ROOM} h</span></div>
        ${state.view === 'week' ? weekGrid(room, own) : own.length ? `<div class="table-wrap" style="border:0;border-radius:0"><table class="data">
          <thead><tr><th>Lecture</th><th class="c-name">Course name</th><th class="num">Students</th><th class="c-time">Time</th></tr></thead><tbody>${rows}</tbody></table></div>`
          : '<p class="br-empty">Nothing held here.</p>'}
      </section>`;
    }).join('');
  }
  $('#view').addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) { state.view = b.dataset.view; render(); } });
  A.tip(document.querySelector('main'));
  render();
})();
