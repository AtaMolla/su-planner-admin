/* Room assignment tab: a room for every class of the Algorithm timetable (data/algo-ie.js), by number of students.
   Biggest classes choose first; each takes the smallest room that is free at all its hours and seats its students.
   If no free room is big enough, the class is split over the biggest free rooms until everyone has a seat.
   Labs go first and use the lab room SU uses for that course, else another lab room. Only IE's courses are placed: other departments' classes are not counted. */
(() => {
  'use strict';
  const A = window.SUAdmin;
  const esc = A.esc;
  const $ = (id) => document.getElementById(id);
  const ALGO = window.ALGO_ASSIGNMENT.ie;
  const FALL = window.COURSE_DATA;
  const TEACH = new Set(['Classroom', 'TEAL Classroom', 'Auditorium']);
  const TYPE = { R: 'recitation', L: 'lab' };

  // 'M9' = Monday 09:40 -> slot number in SUAdmin's week (13 rows a day from 08:40)
  const slots = (text) => text.split(',').map((x) => 'MTWRF'.indexOf(x[0]) * A.ROWS + Number(x.slice(1)) - 8);
  const ROOMS = window.ROOM_DATA.rooms.map(([b, code, name, type, seats]) => ({ id: `${b} ${code}`, type, seats }));
  const seatsOf = new Map(ROOMS.map((r) => [r.id, r.seats]));

  // ---------- students ----------
  const enrolled = (crn) => (window.ENROLMENT.seats[crn] || [0, 0])[1];
  const suCourse = (code) => FALL.courses.find((c) => c.code === code);
  function students(code) {                                  // everyone in the course's lectures this term
    const c = suCourse(code);
    return c ? c.classes.filter((k) => !k.type).flatMap((k) => k.sections).reduce((t, s) => t + enrolled(s.crn), 0) : 0;
  }
  // lab rooms SU uses for a course this term
  function labRooms(code) {
    const c = suCourse(code);
    const ids = new Set();
    for (const k of c ? c.classes.filter((k) => k.type === 'L') : []) for (const s of k.sections) for (const m of s.schedule) {
      const r = A.roomOf(FALL.places[m.place]);
      if (r && seatsOf.has(r.id)) ids.add(r.id);
    }
    return [...ids];
  }

  // ---------- the classes ----------
  const CLASSES = [];
  for (const c of ALGO) {
    const total = students(c.code);
    if (!total) continue;                                    // not open this term
    const secs = Object.entries(c.lec);
    const su = suCourse(c.code)?.classes.find((k) => !k.type)?.sections || [];
    for (const [sec, t] of secs) {
      const same = su.find((s) => s.group === sec);          // SU's own section with this letter, if there is one
      const n = secs.length === 1 ? total : (same && enrolled(same.crn)) || Math.ceil(total / secs.length);
      CLASSES.push({ code: c.code, label: `${c.code}${sec ? `-${sec}` : ''}`, kind: 'Lecture', hrs: slots(t), students: n });
    }
    (c.grp || []).forEach((t, i, all) => CLASSES.push({
      code: c.code, label: `${c.code} ${TYPE[c.type]}${all.length > 1 ? ` ${'ABCDEFGH'[i]}` : ''}`, kind: c.type === 'L' ? 'Lab' : 'Recitation',
      hrs: slots(t), students: Math.ceil(total / all.length), labs: c.type === 'L' ? labRooms(c.code) : null,
    }));
  }

  // ---------- assign: biggest class first, smallest room that fits ----------
  const busy = new Map();                                    // room -> set of slots taken
  const free = (id, hrs) => !hrs.some((h) => busy.get(id)?.has(h));
  const take = (id, hrs) => { if (!busy.has(id)) busy.set(id, new Set()); hrs.forEach((h) => busy.get(id).add(h)); };
  // labs first (they need their own rooms), then the biggest classes
  for (const k of [...CLASSES].sort((a, b) => !!b.labs - !!a.labs || b.students - a.students)) {
    const kinds = k.labs ? [(r) => k.labs.includes(r.id), (r) => r.type === 'Laboratory', (r) => TEACH.has(r.type)]  // SU's lab room, any lab, a classroom
      : [(r) => TEACH.has(r.type)];
    const pools = kinds.map((kind) => ROOMS.filter(kind).filter((r) => free(r.id, k.hrs)).sort((a, b) => a.seats - b.seats));
    const one = pools.map((p) => p.find((r) => r.seats >= k.students)).find(Boolean);
    const pool = pools[pools.length - 1];
    k.rooms = [];
    if (one) k.rooms.push(one);
    else for (const r of [...pool].reverse()) {              // split over the biggest free rooms
      k.rooms.push(r);
      if (k.rooms.reduce((t, x) => t + x.seats, 0) >= k.students) break;
    }
    k.rooms.forEach((r) => take(r.id, k.hrs));
    k.seats = k.rooms.reduce((t, r) => t + r.seats, 0);
  }

  // ---------- page ----------
  const num = (n) => n.toLocaleString('en-US');
  const split = CLASSES.filter((k) => k.rooms.length > 1).length;
  const short = CLASSES.filter((k) => k.seats < k.students).length;
  $('tiles').innerHTML = [[CLASSES.length, 'classes'], [CLASSES.length - split - short, 'in one room big enough'], [split, 'split over 2+ rooms'],
    [short, 'without enough seats'], [busy.size, 'rooms used']]
    .map(([v, l]) => `<div class="tile"><b>${num(v)}</b><span>${l}</span></div>`).join('');
  const state = { view: 'class' };
  function render() {
    $('view').innerHTML = [['class', 'By class'], ['room', 'By room']].map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === state.view}">${l}</button>`).join('');
    if (state.view === 'class') {
      $('table').innerHTML = `<div class="table-wrap"><table class="data"><thead><tr><th>Class</th><th>Time</th><th>Students</th><th>Room</th><th>Seats</th></tr></thead><tbody>${CLASSES.map((k) =>
        `<tr${k.seats < k.students ? ' class="ra-short"' : ''}><td>${esc(k.label)}</td><td>${esc(A.slotsLabel(k.hrs))}</td><td>${num(k.students)}</td><td>${k.rooms.map((r) => esc(r.id)).join(' + ') || '–'}</td><td>${num(k.seats)}</td></tr>`).join('')}</tbody></table></div>`;
    } else {
      const rows = [...busy.keys()].sort((a, b) => seatsOf.get(b) - seatsOf.get(a) || A.byCode(a, b)).map((id) => {
        const here = CLASSES.filter((k) => k.rooms.some((r) => r.id === id));
        return `<tr><td>${esc(id)}</td><td>${num(seatsOf.get(id))}</td><td>${num(busy.get(id).size)}</td><td>${here.map((k) => `${esc(k.label)} <span class="muted">(${num(k.students)})</span>`).join(', ')}</td></tr>`;
      });
      $('table').innerHTML = `<div class="table-wrap"><table class="data"><thead><tr><th>Room</th><th>Seats</th><th>Hours a week</th><th>Classes (students)</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
    }
  }
  $('view').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) { state.view = b.dataset.v; render(); } });
  render();
})();
