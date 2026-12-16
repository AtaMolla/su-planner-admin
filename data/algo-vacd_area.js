/* The Algorithm timetable for VACD_AREA's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  vacd_area: [
    { code: 'VA 201', lec: { '': 'M13,M14,W13,W14' } },
    { code: 'VA 203', lec: { '': 'M15,M16,W15,W16' } },
    { code: 'VA 301', lec: { '': 'M9,M10,W9,W10' } },
    { code: 'VA 303', lec: { '': 'T9,T10,R9' } },
    { code: 'VA 401', lec: { '': 'M11,M12,W11,W12' } },
    { code: 'VA 403', lec: { '': 'T11,R10,R11' } },
    // core electives
    { code: 'HART 292', core: true, lec: { '': 'T14,R13,R14' } },
    { code: 'VA 430', core: true, lec: { '': 'T15,T16,R15' } },
    // area electives
    { code: 'HART 425', core: true, area: true, lec: { '': 'T17,R16,R17' } },
    { code: 'VA 325', core: true, area: true, lec: { '': 'T12,T13,R12' } },
    { code: 'VA 328', core: true, area: true, lec: { '': 'T11,R10,R11' } },
    { code: 'VA 431', core: true, area: true, lec: { '': 'M15,M16,W15' } },
    { code: 'VA 433', core: true, area: true, lec: { '': 'T9,T10,R9' } },
  ],
});
