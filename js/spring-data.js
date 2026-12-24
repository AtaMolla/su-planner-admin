/* Spring pages (spring.html, springrooms.html): the Fall pages' own code (js/assign.js, js/roomassign.js) with spring data.
   Load after the data files and before every other script. It puts our Spring timetable (data/spring-timetable.js) and SU's spring
   sections (data/schedule-202602.js) where those scripts look for Fall's, and sets window.SPRING for the few texts and rules that differ. */
(() => {
  'use strict';
  const D = window.SPRING_TIMETABLE;
  const R = window.SU_REQUIREMENTS;
  const IDS = ['ie', 'cs', 'dsa', 'ee', 'mat', 'me', 'bio', 'econ', 'psir', 'psy', 'vacd', 'mgmt'];
  window.COURSE_DATA = window.SU_SCHEDULES['202602'];
  const fixed = (code) => /^(HUM 201\/202|SPS 303)$/.test(code);      // keep SU's times: not in the lists, as in Fall

  // our timetable, one list for each program (its part of the one timetable) and one for all
  const hours = (k) => k[3].replace(/ /g, ',');
  const row = (code, p) => {
    const c = D.courses[code], of = (kind) => c.classes.filter((k) => k[0] === kind);
    const required = p ? c.progs[p] === 'req' : Object.values(c.progs).includes('req');
    return { code, ...(required ? {} : { core: true }), ...(p ? {} : { progs: c.progs }), lec: Object.fromEntries(of('Lec').map((k) => [k[1], hours(k)])), type: 'R', grp: of('Rec').map(hours), labs: of('Lab').map(hours) };
  };
  const list = (p) => Object.keys(D.courses).filter((c) => !fixed(c) && (!p || D.courses[c].progs[p])).map((c) => row(c, p));
  window.ALGO_ASSIGNMENT = Object.fromEntries([...IDS.map((p) => [p, list(p)]), ['combined', list('')]]);

  // students of every lecture section: the course's students, shared out as in the room model
  const seats = {};
  for (const [code, d] of Object.entries(D.courses)) {
    const c = window.COURSE_DATA.courses.find((x) => x.code === code);
    if (!c) continue;
    const secs = c.classes.filter((k) => !k.type).flatMap((k) => k.sections);
    const planned = secs.map((s) => (D.rooms.find((r) => r[0] === code && !r[2] && r[1] === (s.group === '0' ? '' : s.group)) || [])[3] || 0);
    let over = planned.reduce((a, b) => a + b, 0) - d.students;          // the shares are rounded up: take the extra off again
    secs.forEach((s, i) => { const less = over > 0 && planned[i] ? 1 : 0; over -= less; seats[s.crn] = [0, planned[i] - less]; });
    if (over < 0) seats[(secs[0] || c.classes[0].sections[0]).crn] = [0, (planned[0] || 0) - over];      // no lecture (ENS 491)
  }
  window.ENROLMENT = { term: '202602', seats };

  // rooms for every class (room_model.py)
  window.ALL_ROOMS = { algo: {
    optimal: true, atLeast: D.noSeat, noSeat: D.noSeat, none: [],
    rows: D.rooms.map((r) => [r[0], r[1], r[2], r[3], r[4], r[5], 0, 0]), kept: D.kept.map(([code, sec, kind, room, times]) => [code, sec, kind, 0, times, [room]]),
    extra: [...new Set(D.rooms.flatMap((r) => r[5]))].filter((id) => !window.ROOM_DATA?.rooms.some(([b, c]) => `${b} ${c}` === id)),
  } };

  // a program's required courses and core electives, open this spring or not: years follow the whole prerequisite chain
  const NOT_CORE = ['UC_', 'FC_', '_AEL', '_ARE', '_FEL', '_FRE'];
  const pools = Object.fromEntries(IDS.map((p) => {
    const terms = R.programs[p].terms;
    return [p, [...new Set(terms[Object.keys(terms).sort().pop()].filter((g) => !NOT_CORE.some((k) => g.id.includes(k))).flatMap((g) => R.pools[g.pool] || []))]];
  }));
  pools.combined = [...new Set(Object.values(pools).flat())];
  // a course outside the timetable that is one class with a course of ours (same hours, room and instructor, like EE 556 and EE 406): it moves along
  const spots = (c) => c.classes.filter((k) => !k.type).flatMap((k) => k.sections).filter((s) => s.schedule.length).map((s) => JSON.stringify([s.instructors, s.schedule]));
  const oursAt = new Map(window.COURSE_DATA.courses.filter((c) => D.courses[c.code]).flatMap((c) => spots(c).map((s) => [s, c.code])));
  const joint = Object.fromEntries(window.COURSE_DATA.courses.filter((c) => !D.courses[c.code]).map((c) => [c.code, spots(c)])
    .filter(([, s]) => s.length && s.every((x) => oursAt.has(x))).map(([code, s]) => [code, oursAt.get(s[0])]));
  const from = (what) => Object.keys(D.courses).filter((c) => D.courses[c].from === what);
  const num = (n) => n.toLocaleString('en-US');
  window.SPRING = {
    name: 'Our timetable', pools, joint,
    lead: (who, all) => `${all ? "All 12 programs' required courses and core electives in one timetable" : `${who}'s required courses and core electives, as they are in the one timetable made for all programs`}: SU's own Spring 2026-2027 times against our timetable. The rules are the same as in Fall; a lab that needs a special room (such as FENS G049/G050) may use another day when that room is taken on Friday. A pair counts if it counts in some program. First-year courses keep SU's times. Only courses open this spring are here.`,
    note: `<b>Our timetable: best found, not proven optimal</b> (a quick search, then Gurobi worked on it for 10 min). For all programs together the best possible score is somewhere between ${num(D.bound)} and 2,305. Ours scores ${num(D.objective)}: a little more, because it spreads the big lectures so that far fewer students are left without a seat.`,
    students: `Students = everyone in the course's lectures last spring (Spring 2025-2026, SU's class search), from all programs, because registration for Spring 2026-2027 is not open yet. This fall's number: ${from('this fall').join(', ')}. Not open last spring, so a middle value (33) is used: ${from('median').join(', ')}.`,
  };
})();
