/* The Algorithm timetable for BIO's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  bio: [
    { code: 'BIO 303', lec: { '': 'T9,T10,R9' }, type: 'L', grp: ['F14,F15,F16'] },
    { code: 'BIO 321', lec: { '': 'T11,R10,R11' }, type: 'L', grp: ['F9,F10,F11'] },
    { code: 'BIO 335', lec: { '': 'T14,R13,R14' }, type: 'L', grp: ['F14,F15,F16'] },
    { code: 'CHEM 212', lec: { '': 'T15,T16,R15' }, type: 'L', grp: ['F9,F10'] },
    { code: 'ENS 210', lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F14,F15'] },
    { code: 'NS 201', lec: { '': 'M9,M10,W9' } },
    { code: 'ENS 491', lec: {}, type: 'R', grp: ['F16,F17', 'F9,F10', 'F14,F15'] },
    // core electives
    { code: 'BIO 363', core: true, lec: { '': 'M12,M13,W12' } },
    { code: 'BIO 407', core: true, lec: { '': 'M14,W13,W14' } },
    { code: 'BIO 421', core: true, lec: { '': 'M15,M16,W15' }, type: 'L', grp: ['F9,F10,F11'] },
    { code: 'BIO 423', core: true, lec: { '': 'M17,W16,W17' } },
    { code: 'BIO 444', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'CHEM 301', core: true, lec: { '': 'M11,W10,W11' }, type: 'L', grp: ['F9,F10,F11'] },
    { code: 'CS 201', core: true, lec: { A: 'M9,M10,W9', B: 'M12,M13,W12' }, type: 'R', grp: ['F16,F17', 'F14,F15', 'F9,F10'] },
    { code: 'CS 204', core: true, lec: { '': 'M15,M16,W15' }, type: 'L', grp: ['F16,F17', 'F14,F15', 'F9,F10'] },
    { code: 'ENS 202', core: true, lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F16,F17'] },
    { code: 'ENS 205', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'MATH 203', core: true, lec: { A: 'M9,M10,W9', B: 'M11,W10,W11' }, type: 'R', grp: ['F11', 'F17', 'F14', 'F15'] },
    { code: 'MATH 204', core: true, lec: { A: 'M12,M13,W12', B: 'M14,W13,W14' }, type: 'R', grp: ['F11', 'F17', 'F16'] },
    { code: 'MATH 306', core: true, lec: { A: 'M15,M16,W15', B: 'M17,W16,W17', C: 'M9,M10,W9' }, type: 'R', grp: ['F11', 'F17', 'F9', 'F14', 'F15', 'F16', 'F10'] },
    { code: 'PHYS 303', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'BIO 306', core: true, lec: { '': 'T11,R10,R11' }, type: 'L', grp: ['F9,F10,F11'] },
    { code: 'CS 300', core: true, lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F14,F15', 'F9,F10'] },
    { code: 'CS 301', core: true, lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F11', 'F17'] },
    { code: 'CS 306', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F11', 'F16'] },
  ],
});
