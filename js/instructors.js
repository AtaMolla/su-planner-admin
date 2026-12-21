/* Who teaches a lecture now (data/courses.js), and whether anyone would teach two lectures at the same hour in one of our timetables.
   SU writes "(P)" after the main instructor; the others are co-instructors. Recitations and labs are left out: SU lists the course's
   instructor for them, not the assistant who holds them. */
window.SUTeach = (() => {
  'use strict';
  const D = window.COURSE_DATA;
  const people = (s) => {                                  // main instructor first
    const all = (D.instructors[s.instructors] || '').split(',').map((t) => ({ main: /\(P\)/.test(t), name: t.replace(/\s*\(P\)/, '').trim() }))
      .filter((p) => p.name && !/^(TBA|Staff)$/i.test(p.name));
    if (all.length && !all.some((p) => p.main)) all[0].main = true;
    return all.sort((a, b) => b.main - a.main);
  };
  const lecturesOf = new Map(D.courses.map((c) => [c.code, c.classes.filter((k) => !k.type).flatMap((k) => k.sections)]));
  const slotsOf = (s) => s.schedule.filter((m) => m.start >= 0 && m.day >= 0).flatMap((m) => Array.from({ length: m.duration }, (_, i) => m.day * 100 + m.start + i));
  // the people of lecture section sec: SU's section with this letter, else the one at the same place in the list (PHYS 113 A, B = SU's A1, A2),
  // else SU's first one (MATH 204: two lectures in our timetables, one at SU)
  function of(code, sec) {
    const list = lecturesOf.get(code) || [];
    const own = list.find((s) => s.group === (sec || '0')) || list[/^[A-Z]$/.test(sec || '') ? sec.charCodeAt(0) - 65 : 0] || list[0];
    return own ? people(own) : [];
  }
  const short = (code, sec) => { const p = of(code, sec); return p.length ? p[0].name + (p.length > 1 ? ` +${p.length - 1}` : '') : ''; };
  const full = (code, sec) => of(code, sec).map((p) => p.name).join(', ');

  // courses SU itself puts at one hour under one person: one class with two codes (ENRG 424 and 524), or a course's coordinator (NS 101)
  const together = new Set();
  {
    const at = new Map();
    for (const [code, list] of lecturesOf) for (const s of list) for (const p of people(s)) for (const h of new Set(slotsOf(s))) {
      const k = `${p.name}|${h}`;
      for (const other of at.get(k) || []) together.add(`${p.name}|${[code, other].sort().join('|')}`);
      at.set(k, [...(at.get(k) || []), code]);
    }
  }
  // lectures: [{ code, sec, hrs: [day * 100 + row] }]. outside: also SU's other lectures at SU's own hours.
  // Gives { twice: main instructor of both, others: the same with a lecture that is not in the timetable, shared: a co-instructor of one of them, alike: left out because SU does it too }
  function check(lectures, outside) {
    const inside = new Set(lectures.map((l) => l.code));
    const all = lectures.map((l) => ({ ...l, who: of(l.code, l.sec) }));
    if (outside) for (const [code, list] of lecturesOf) if (!inside.has(code)) for (const s of list) all.push({ code, sec: s.group === '0' ? '' : s.group, hrs: slotsOf(s), who: people(s), out: true });
    const by = new Map();
    for (const l of all) for (const p of l.who) by.set(p.name, [...(by.get(p.name) || []), { l, main: p.main }]);
    const res = { twice: [], others: [], shared: [], alike: [], people: new Set(all.filter((l) => !l.out).flatMap((l) => l.who.map((p) => p.name))).size, unknown: all.filter((l) => !l.out && !l.who.length) };
    for (const [name, list] of by) list.forEach((a, i) => list.slice(i + 1).forEach((b) => {
      if (a.l.out && b.l.out) return;
      const hrs = a.l.hrs.filter((h) => b.l.hrs.includes(h));
      if (!hrs.length) return;
      const kind = together.has(`${name}|${[a.l.code, b.l.code].sort().join('|')}`) ? 'alike' : !(a.main && b.main) ? 'shared' : a.l.out || b.l.out ? 'others' : 'twice';
      res[kind].push({ name, a: a.l, b: b.l, hrs });
    }));
    return res;
  }
  return { of, short, full, check };
})();
