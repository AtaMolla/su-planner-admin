/* The Algorithm timetable for IE's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: random start, then moves and swaps for 15 s, then every class tried at every time).
   Rules: HUM 201/202 and SPS 303 keep SU's times; MATH 212 on the Mon/Wed 4-hour blocks; lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs (2 h) and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (unless more sections than blocks).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = {
  ie: [
    { code: 'ENS 208', lec: { A: 'T12,T13,R12', B: 'T17,R16,R17' } },
    { code: 'MATH 203', lec: { A: 'M15,M16,W15', B: 'M9,M10,W9' }, type: 'R', grp: ['F14', 'F9', 'F15', 'F10'] },
    { code: 'MATH 212', lec: { A: 'M9,M10,W9,W10', B: 'M9,M10,W9,W10', C: 'M12,M13,W12,W13', D: 'M15,M16,W15,W16' }, type: 'R', grp: ['F9', 'F15', 'F16', 'F14'] },
    { code: 'DSA 201', lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F16,F17', 'F14,F15', 'F9,F10'] },
    { code: 'ENS 209', lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F16,F17', 'F14,F15'] },
    { code: 'IE 303', lec: { '': 'T9,T10,R9' } },
    { code: 'PHYS 113', lec: { A: 'T17,R16,R17', B: 'T15,T16,R15' }, type: 'L', grp: ['F14,F15', 'F10,F11', 'F15,F16', 'F10,F11'] },
    { code: 'IE 311', lec: { A: 'M12,M13,W12', B: 'M15,M16,W15' }, type: 'R', grp: ['F14,F15', 'F10,F11'] },
    { code: 'MATH 306', lec: { A: 'M12,M13,W12', B: 'M17,W16,W17', C: 'M15,M16,W15' }, type: 'R', grp: ['F11', 'F16', 'F10', 'F17', 'F15', 'F9', 'F14'] },
    { code: 'IE 305', lec: { A: 'M15,M16,W15', B: 'M11,W10,W11', C: 'M14,W13,W14' }, type: 'R', grp: ['F14,F15', 'F16,F17'] },
    { code: 'IE 312', lec: { A: 'M15,M16,W15', B: 'M14,W13,W14' }, type: 'R', grp: ['F11', 'F16'] },
    { code: 'IE 313', lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F14', 'F15', 'F11'] },
    { code: 'ENS 491', lec: {}, type: 'R', grp: ['F16,F17', 'F14,F15', 'F9,F10'] },
    // core electives
    { code: 'CS 201', core: true, lec: { A: 'M17,W16,W17', B: 'M15,M16,W15' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'ENRG 420', core: true, lec: { '': 'T15,T16,R15' } },
    { code: 'ENS 204', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F9,F10', 'F15,F16'] },
    { code: 'ENS 205', core: true, lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F16,F17', 'F14,F15', 'F9,F10'] },
    { code: 'IE 404', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'IE 413', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'MATH 204', core: true, lec: { A: 'M15,M16,W15', B: 'M9,M10,W9' }, type: 'R', grp: ['F14', 'F11', 'F9'] },
    { code: 'CS 204', core: true, lec: { '': 'T14,R13,R14' }, type: 'L', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'CS 306', core: true, lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F16', 'F11'] },
    { code: 'DSA 210', core: true, lec: { A: 'M11,W10,W11', B: 'M9,M10,W9' }, type: 'R', grp: ['F16', 'F14', 'F9', 'F15'] },
    { code: 'IE 309', core: true, lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F16,F17', 'F10,F11'] },
    { code: 'IE 416', core: true, lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F14,F15'] },
    { code: 'CS 300', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F14,F15', 'F10,F11'] },
    { code: 'IE 304', core: true, lec: { '': 'T17,R16,R17' } },
    { code: 'IE 401', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'IE 403', core: true, lec: { '': 'T14,R13,R14' } },
    { code: 'IE 405', core: true, lec: { '': 'M15,M16,W15' } },
    { code: 'IE 409', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'IE 451', core: true, lec: { '': 'T15,T16,R15' } },
    { code: 'CS 301', core: true, lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F14', 'F9'] },
    { code: 'IE 430', core: true, lec: { '': 'T11,R10,R11' } },
  ],
};
