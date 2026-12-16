/* The Algorithm timetable for PSIR_AREA's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  psir_area: [
    { code: 'ECON 202', lec: { A: 'M9,M10,W9', B: 'M12,M13,W12', C: 'M14,W13,W14' }, type: 'R', grp: ['F9', 'F14', 'F15'] },
    { code: 'IR 201', lec: { '': 'T9,T10,R9' } },
    { code: 'POLS 352', lec: { '': 'T11,R10,R11' } },
    { code: 'PSIR 311', lec: { '': 'T14,R13,R14' } },
    // core electives
    { code: 'POLS 455', core: true, lec: { '': 'T15,T16,R15' } },
    { code: 'SOC 201', core: true, lec: { '': 'T17,R16,R17' } },
    { code: 'IR 405', core: true, lec: { '': 'M15,M16,W15' } },
    { code: 'IR 489', core: true, lec: { '': 'M17,W16,W17' } },
    // area electives
    { code: 'DSA 201', core: true, area: true, lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F16,F17', 'F10,F11', 'F14,F15'] },
    { code: 'POLS 434', core: true, area: true, lec: { '': 'T12,T13,R12' } },
    { code: 'POLS 446', core: true, area: true, lec: { '': 'M11,W10,W11' } },
    { code: 'POLS 495', core: true, area: true, lec: { '': 'M12,M13,W12' } },
  ],
});
