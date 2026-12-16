/* The Algorithm timetable for PSY_AREA's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  psy_area: [
    { code: 'PSY 201', lec: { '': 'T9,T10,R9' } },
    { code: 'PSY 202', lec: { '': 'T11,R10,R11' }, type: 'L', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'PSY 310', lec: { '': 'T14,R13,R14' } },
    { code: 'PSY 320', lec: { '': 'T15,T16,R15' } },
    { code: 'PSY 340', lec: { '': 'T17,R16,R17' } },
    { code: 'PSY 350', lec: { '': 'M9,M10,W9' } },
    // core electives
    { code: 'PHIL 300', core: true, lec: { '': 'M12,M13,W12' } },
    { code: 'ORG 302', core: true, lec: { '': 'M14,W13,W14' } },
    { code: 'PSY 311', core: true, lec: { '': 'M15,M16,W15' } },
    { code: 'PSY 314', core: true, lec: { '': 'M17,W16,W17' } },
    { code: 'PSY 315', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'PSY 360', core: true, lec: { '': 'T12,T13,R12' } },
    // area electives
    { code: 'PSY 407', core: true, area: true, lec: { '': 'T11,R10,R11' } },
    { code: 'PSY 412', core: true, area: true, lec: { '': 'M11,W10,W11' } },
    { code: 'PSY 416', core: true, area: true, lec: { '': 'T14,R13,R14' } },
    { code: 'PSY 445', core: true, area: true, lec: { '': 'T15,T16,R15' } },
  ],
});
