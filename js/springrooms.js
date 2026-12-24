/* Room assignment, spring (springrooms.html): a room for every class of our Spring 2026-27 timetable, worked out beforehand by room_model.py
   (data/spring-timetable.js: rooms, kept). ?p=ie shows the rooms IE's courses use; the other classes there are faded. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const { esc, ROWS } = A;
  const D = window.SPRING_TIMETABLE;
  const $ = (id) => document.getElementById(id);
  const GRID_ROWS = 11;                                      // 08:40 … 18:40
  const HOURS_PER_ROOM = 5 * GRID_ROWS - 2;                  // minus the Friday 12:40–14:30 break
  const BIG = 81;
  const NO_COUNT = 999;                                      // a studio that isn't in the room list
  const IDS = ['ie', 'cs', 'dsa', 'ee', 'mat', 'me', 'bio', 'econ', 'psir', 'psy', 'vacd', 'mgmt'];
  const SHORT = { recitation: 'rec', lab: 'lab', discussion: 'disc', group: 'group' };
  const ask = new URLSearchParams(location.search).get('p') || A.remember('program', 'combined');
  const PROG = IDS.includes(ask) ? ask : 'combined';
  if (ask !== 'first') A.save('program', PROG);
  const ALL = PROG === 'combined';
  const mine = (code) => ALL || !!D.courses[code]?.progs[PROG];

  const slots = (t) => t.split(',').map((x) => 'MTWRF'.indexOf(x[0]) * ROWS + Number(x.slice(1)) - 8).sort((a, b) => a - b);
  const daysOf = (hrs) => [...new Set(hrs.map((h) => Math.floor(h / ROWS)))].map((d) => hrs.filter((h) => Math.floor(h / ROWS) === d));
  const yearOf = (code) => { const d = Number((code.match(/\d/) || ['1'])[0]); return d >= 5 ? 'g' : String(Math.max(1, d)); };
  const label = (code, sec, kind) => `${code}${sec ? ` ${sec}` : ''}${kind ? ` ${SHORT[kind] || kind}` : ''}`;
  const teacher = (code, sec) => { const l = (D.courses[code]?.classes || []).filter((k) => k[0] === 'Lec'); return (l.find((k) => k[1] === sec) || (l.length === 1 ? l[0] : []))[2] || ''; };
  const uses = [];                                           // one entry for each room a class is in
  for (const [code, sec, kind, students, times, rooms] of D.rooms) {
    const days = daysOf(slots(times));
    const where = new Set(rooms).size > 1 ? days.map((d, i) => `${A.DAY_NAMES[Math.floor(d[0] / ROWS)]} in ${rooms[i]}`).join(', ') : '';
    for (const room of new Set(rooms)) uses.push({ code, room, students, where, year: yearOf(code), by: kind ? '' : teacher(code, sec), label: label(code, sec, kind), name: `${A.courseName(code) || code}${kind ? ` (${kind})` : ''}`, slots: days.filter((_, i) => rooms[i] === room).flat() });
  }
  for (const [code, sec, kind, room, times] of D.kept) uses.push({ kept: true, code, room, students: 0, where: '', year: yearOf(code), by: '', label: label(code, sec, kind), name: `${A.courseName(code) || code}${kind ? ` (${kind})` : ''}`, slots: slots(times) });
  const ROOMS = new Map(window.ROOM_DATA.rooms.map(([b, c, , type, n]) => [`${b} ${c}`, { id: `${b} ${c}`, building: b, type, seats: n }]));
  for (const u of uses) if (!ROOMS.has(u.room)) ROOMS.set(u.room, { id: u.room, building: 'Other', type: 'not in the room list', seats: 0 });
  const OF = new Map([...ROOMS.keys()].map((id) => [id, uses.filter((u) => u.room === id).sort((a, b) => a.slots[0] - b.slots[0])]));

  // ---------- top ----------
  $('program').innerHTML = [['combined', 'Combined'], ...IDS.map((p) => [p, p.toUpperCase()])].map(([p, l]) => `<a href="?p=${p}"${p === PROG ? ' aria-current="true"' : ''}>${l}</a>`).join('');
  $('prog-name').textContent = ALL ? 'all programs' : PROG.toUpperCase();
  $('faded').hidden = ALL;
  const rows = D.rooms.filter((r) => mine(r[0]));
  const small = rows.filter((r) => r[3] > r[6]).sort((a, b) => (b[3] - b[6]) - (a[3] - a[6]));
  const lack = small.reduce((t, r) => t + r[3] - r[6], 0);
  const inUse = new Set(rows.flatMap((r) => r[5]));
  $('tiles').innerHTML = [[rows.length, 'classes: lectures, recitations and labs'], [inUse.size, 'rooms used by them'], [rows.length - small.length, 'in a room with a seat for everyone'], [small.length, 'in a room that is too small'],
    [lack, `students without a seat${ALL ? ' (proven: no other rooms do better at these times)' : ''}`]].map(([n, t]) => `<div class="tile"><b>${n}</b><span>${t}</span></div>`).join('');
  $('missing').innerHTML = small.length ? `<details class="ra-miss"><summary><b>Room too small (${small.length})</b></summary><ul>${small.map((r) => `<li>${esc(label(r[0], r[1], r[2]))} · ${r[3]} students in ${esc([...new Set(r[5])].join(' and '))} (${r[6]} seats) · ${esc(A.slotsLabel(slots(r[4]).map((h) => h)))}</li>`).join('')}</ul></details>` : '';

  // ---------- rooms ----------
  const buildings = [['big', `Big rooms (${BIG}+)`], ...['FASS', 'FENS', 'SBS', 'UC', 'Other'].map((b) => [b, b])];
  const view = { show: A.remember('roomassign-view', 'week'), building: A.remember('springrooms-building', 'big'), find: '' };
  if (!buildings.some(([b]) => b === view.building)) view.building = 'big';
  const plain = (t) => t.toLocaleUpperCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/İ/g, 'I');       // Kılıç = KILIC
  const has = (u) => plain(u.label).startsWith(plain(view.find)) || plain(u.room).includes(plain(view.find)) || plain(u.by).includes(plain(view.find));
  const faded = (u) => (mine(u.code) ? '' : ' style="opacity:.4"');
  const isBreak = (d, r) => d === 4 && (r === 4 || r === 5);
  function weekGrid(room, own) {
    let html = `<div class="wk"><div class="wk-h"></div>${A.DAY_NAMES.map((d) => `<div class="wk-h">${d}</div>`).join('')}`;
    for (let r = 0; r < GRID_ROWS; r++) {
      html += `<div class="wk-t">${A.rowStart(r)}</div>`;
      for (let d = 0; d < 5; d++) {
        const here = own.filter((u) => u.slots.includes(d * ROWS + r));
        const tip = `<b>${esc(room.id)} · ${A.DAY_NAMES[d]} ${A.rowStart(r)}–${A.rowEnd(r)}</b><br>${here.map((u) => `${esc(u.label)} · ${u.kept ? 'stays as at SU' : `${u.students} students`}${u.where ? ` · ${esc(u.where)}` : ''} · ${esc(u.name)}${u.by ? ` · ${esc(u.by)}` : ''}`).join('<br>') || 'Free'}`;
        const clash = here.length > 1 && here.some((u) => !u.kept);        // SU itself puts some first-year groups together in one room
        html += `<div class="wk-c ${clash ? 'over' : here.length ? 'some' : isBreak(d, r) ? 'brk' : ''}" data-tip="${esc(tip)}">${isBreak(d, r) && !here.length ? '<span class="wk-brk">break</span>' : ''}${here.map((u) => `<span class="wk-chip ${u.kept ? 'kept' : `y${u.year}`}${!u.kept && room.seats && u.students > room.seats ? ' oq' : ''}"${faded(u)}>${esc(u.label)}${u.by ? `<small>${esc(u.by)}</small>` : ''}</span>`).join('')}</div>`;
      }
    }
    return `${html}</div>`;
  }
  const listTable = (own) => `<div class="table-wrap" style="border:0;border-radius:0"><table class="data"><thead><tr><th>Class</th><th class="c-name">Course name</th><th class="c-who">Instructor</th><th class="num">Students</th><th class="c-time">Time</th></tr></thead><tbody>${own.map((u) => `<tr${view.find && has(u) ? ' class="hit"' : ''}${faded(u)}><td class="nowrap"><span class="yr-dot ${u.kept ? 'kept' : `y${u.year}`}"></span><b>${esc(u.label)}</b></td><td class="c-name cname">${esc(u.name)}${u.where ? ` <span class="small muted">${esc(u.where)}</span>` : ''}</td><td class="c-who small">${esc(u.by)}</td><td class="num">${u.kept ? 'as at SU' : u.students}</td><td class="c-time small">${esc(A.slotsLabel(u.slots))}</td></tr>`).join('')}</tbody></table></div>`;
  function render() {
    A.save('roomassign-view', view.show); A.save('springrooms-building', view.building);
    $('view').innerHTML = [['week', 'Week grid'], ['list', 'List']].map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === view.show}">${l}</button>`).join('');
    $('building').innerHTML = buildings.map(([b, l]) => `<button type="button" data-b="${b}" aria-pressed="${!view.find && b === view.building}">${l}</button>`).join('');
    const inView = (r) => (view.building === 'big' ? r.seats >= BIG : r.building === view.building);
    const holds = (r) => OF.get(r.id).some((u) => (ALL || mine(u.code)) && (!view.find || has(u)));
    const list = [...ROOMS.values()].filter((r) => (view.find || inView(r)) && holds(r)).sort((a, b) => b.seats - a.seats || a.id.localeCompare(b.id));
    const idle = view.find ? [] : [...ROOMS.values()].filter((r) => inView(r) && !OF.get(r.id).length);
    $('rooms').innerHTML = (list.map((room) => {
      const own = OF.get(room.id), hours = new Set(own.flatMap((u) => u.slots)).size;
      return `<section class="card br-card"><div class="br-head"><h3 class="br-name">${esc(room.id)} <small>${room.seats ? `${room.seats} seats · ` : ''}${esc(room.type)}</small></h3><span class="br-count">${own.filter((u) => !u.kept).length} placed, ${own.filter((u) => u.kept).length} kept</span></div>
        <div class="br-hours"><span>Hours in use a week:</span><span class="meter"><i style="width:${Math.min(100, Math.round((hours / HOURS_PER_ROOM) * 100))}%"></i></span><b>${hours} h</b><span>of ${HOURS_PER_ROOM} h</span></div>
        ${view.show === 'week' ? weekGrid(room, own) : listTable(own)}</section>`;
    }).join('') || '<p class="br-empty">Nothing found.</p>') + (idle.length ? `<p class="small muted">Not used: ${esc(idle.map((r) => r.id).join(', '))}.</p>` : '');
  }
  $('view').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) { view.show = b.dataset.v; render(); } });
  $('building').addEventListener('click', (e) => { const b = e.target.closest('[data-b]'); if (b) { view.building = b.dataset.b; view.find = ''; $('find').value = ''; render(); } });
  $('find').addEventListener('input', () => { view.find = $('find').value.trim(); render(); });
  A.tip(document.querySelector('main'));
  render();
})();
