/* Room assignment tab: the big rooms (81+ seats), laid out like the Big rooms tab, with IE's lectures of the
   Algorithm timetable (data/algo-ie.js) placed in them. Only lectures with more than 80 students need a big room;
   recitations and labs fit in normal rooms. Every other lecture keeps SU's time and big room this term.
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
  const ALGO = window.ALGO_ASSIGNMENT.ie;
  const OURS = new Set(ALGO.map((c) => c.code));
  const yearOf = (code) => { const d = Number((String(code).match(/\d/) || ['1'])[0]); return d >= 5 ? 'g' : String(Math.max(1, d)); };
  const slots = (text) => text.split(',').map((x) => 'MTWRF'.indexOf(x[0]) * ROWS + Number(x.slice(1)) - 8);   // 'M9' = Mon 09:40

  // ---------- big rooms ----------
  const bigRooms = window.ROOM_DATA.rooms
    .map(([b, code, name, type, seats]) => ({ id: `${b} ${code}`, type, seats }))
    .filter((r) => r.seats >= LARGE)
    .sort((a, b) => b.seats - a.seats || a.id.localeCompare(b.id));
  const isBig = new Map(bigRooms.map((r) => [r.id, r]));

  // ---------- lectures that stay: every other course's lectures in a big room now ----------
  const kept = new Map();                                    // one class under several codes = one entry
  for (const c of data.courses) {
    if (OURS.has(c.code)) continue;
    for (const cl of c.classes.filter((k) => !k.type)) for (const s of cl.sections) {
      const byRoom = new Map();
      for (const m of s.schedule) {
        if (m.start < 0 || m.day < 0 || m.day > 4) continue;
        const room = A.roomOf(data.places[m.place]);
        if (!room || !isBig.has(room.id)) continue;
        if (!byRoom.has(room.id)) byRoom.set(room.id, new Set());
        for (let k = 0; k < m.duration; k++) byRoom.get(room.id).add(m.day * ROWS + m.start + k);
      }
      for (const [room, set] of byRoom) {
        const hrs = [...set].sort((a, b) => a - b);
        const key = `${room}|${s.instructors}|${hrs.join(',')}`;
        const label = `${c.code}${s.group && s.group !== '0' ? ` ${s.group}` : ''}`;
        if (kept.has(key)) { kept.get(key).label += ` / ${label}`; continue; }
        kept.set(key, { room, label, name: A.courseName(c.code) || c.name, year: yearOf(c.code), slots: hrs, ours: false });
      }
    }
  }
  const uses = [...kept.values()];

  // ---------- IE's lectures with more than 80 students ----------
  const enrolled = (crn) => (window.ENROLMENT.seats[crn] || [0, 0])[1];
  const LECTURES = [];
  for (const c of ALGO) {
    const su = data.courses.find((x) => x.code === c.code)?.classes.find((k) => !k.type)?.sections || [];
    const total = su.reduce((t, s) => t + enrolled(s.crn), 0);
    const secs = Object.entries(c.lec);
    for (const [sec, t] of secs) {
      const same = su.find((s) => s.group === sec);         // SU's section with this letter, if there is one
      const students = secs.length === 1 ? total : (same && enrolled(same.crn)) || Math.ceil(total / secs.length);
      if (students >= LARGE) LECTURES.push({ label: `${c.code}${sec ? ` ${sec}` : ''}`, name: A.courseName(c.code) || c.code, year: yearOf(c.code), slots: slots(t), students, ours: true });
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
  const state = { view: A.remember('roomassign-view', 'week') };
  const isBreak = (d, r) => d === 4 && (r === 4 || r === 5);
  const chip = (s, room) => `<span class="wk-chip y${s.year}${s.ours ? ' ra-ours' : ''}${s.ours && s.students > room.seats ? ' oq' : ''}">${esc(s.label)}</span>`;
  function weekGrid(room, own) {
    let html = '<div class="wk"><div class="wk-h"></div>' + A.DAY_NAMES.map((d) => `<div class="wk-h">${d}</div>`).join('');
    for (let r = 0; r < GRID_ROWS; r++) {
      html += `<div class="wk-t">${A.rowStart(r)}</div>`;
      for (let d = 0; d < 5; d++) {
        const here = own.filter((s) => s.slots.includes(d * ROWS + r));
        const tip = `<b>${room.id} · ${A.DAY_NAMES[d]} ${A.rowStart(r)}–${A.rowEnd(r)}</b><br>`
          + (here.length ? here.map((s) => `${esc(s.label)}${s.ours ? ` · ${s.students} students · placed here` : ' · stays (SU)'} · ${esc(s.name)}`).join('<br>') : 'Free');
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
      <div class="tile"><b>${LECTURES.length}</b><span>IE lectures with ${LARGE}+ students</span></div>
      <div class="tile"><b>${placed}</b><span>placed in a big room</span></div>
      <div class="tile"><b>${notPlaced.length}</b><span>no big room free</span></div>`;
    $('#missing').innerHTML = notPlaced.length ? `<div class="ra-miss"><b>No big room free:</b><ul>${notPlaced.map((l) => `<li>${esc(l.label)} · ${l.students} students · ${esc(A.slotsLabel(l.slots))}</li>`).join('')}</ul></div>` : '';
    $('#rooms').innerHTML = bigRooms.map((room) => {
      const own = uses.filter((s) => s.room === room.id).sort((a, b) => a.slots[0] - b.slots[0]);
      const mine = own.filter((s) => s.ours);
      const hours = own.reduce((h, s) => h + s.slots.length, 0);
      const cat = room.seats >= VERY_LARGE ? '<span class="br-cat vl">Very large</span>' : '<span class="br-cat l">Large</span>';
      const rows = own.map((s) => `<tr${s.ours ? ' class="ra-row"' : ''}><td class="nowrap"><span class="yr-dot y${s.year}"></span><b>${esc(s.label)}</b></td>
          <td class="c-name cname">${esc(s.name)}</td><td>${s.ours ? `IE, placed (${s.students} students)` : 'Stays (SU)'}</td>
          <td class="c-time small">${esc(A.slotsLabel(s.slots))}</td></tr>`).join('');
      return `<section class="card br-card">
        <div class="br-head"><h3 class="br-name">${esc(room.id)} <small>${room.seats} seats · ${esc(room.type)}</small></h3>${cat}
          <span class="br-count">${mine.length} IE lecture${mine.length === 1 ? '' : 's'} placed</span></div>
        <div class="br-hours"><span>Hours in use a week:</span>
          <span class="meter"><i style="width:${Math.min(100, Math.round((hours / HOURS_PER_ROOM) * 100))}%"></i></span>
          <b>${hours} h</b><span>of ${HOURS_PER_ROOM} h</span></div>
        ${state.view === 'week' ? weekGrid(room, own) : own.length ? `<div class="table-wrap" style="border:0;border-radius:0"><table class="data">
          <thead><tr><th>Lecture</th><th class="c-name">Course name</th><th></th><th class="c-time">Time</th></tr></thead><tbody>${rows}</tbody></table></div>`
          : '<p class="br-empty">Nothing held here.</p>'}
      </section>`;
    }).join('');
  }
  $('#view').addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) { state.view = b.dataset.view; render(); } });
  A.tip(document.querySelector('main'));
  render();
})();
