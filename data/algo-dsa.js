/* The Algorithm timetable for DSA's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  dsa: [
    { code: 'CS 412', lec: { A: 'M13,M14,W13,W14', B: 'M15,M16,W15,W16' }, type: 'R', grp: ['F9'] },
    { code: 'DSA 201', lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'F10,F11'] },
    { code: 'DSA 210', lec: { A: 'M9,M10,W9', B: 'M11,W10,W11' }, type: 'R', grp: ['F9', 'F14', 'F15', 'F16'] },
    { code: 'MATH 203', lec: { A: 'M12,M13,W12', B: 'M14,W13,W14' }, type: 'R', grp: ['F17', 'F9', 'F10', 'F11'] },
    { code: 'MATH 212', lec: { A: 'M15,M16,W15,W16', B: 'M11,M12,W11,W12', C: 'M9,M10,W9,W10', D: 'M13,M14,W13,W14' }, type: 'R', grp: ['F14', 'F15', 'F16', 'F17'] },
    { code: 'MATH 306', lec: { A: 'M15,M16,W15', B: 'M17,W16,W17', C: 'M9,M10,W9' }, type: 'R', grp: ['F9', 'F10', 'F11', 'F14', 'F15', 'F16', 'F17'] },
    { code: 'ECON 301', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F9'] },
    { code: 'OPIM 390', lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F10'] },
    // core electives
    { code: 'CS 306', core: true, lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F11', 'F14'] },
    { code: 'DSA 440', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'ECON 494', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'EE 311', core: true, lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F15'] },
    { code: 'ENS 208', core: true, lec: { A: 'T14,R13,R14', B: 'T15,T16,R15' } },
    { code: 'ENS 210', core: true, lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F16,F17'] },
    { code: 'ENS 211', core: true, lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F10,F11', 'F16,F17'] },
    { code: 'IE 311', core: true, lec: { A: 'M9,M10,W9', B: 'M14,W13,W14' }, type: 'R', grp: ['F10,F11', 'F14,F15'] },
    { code: 'MATH 204', core: true, lec: { A: 'M15,M16,W15', B: 'M17,W16,W17' }, type: 'R', grp: ['F9', 'F14', 'F15'] },
    { code: 'OPIM 302', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F10'] },
    { code: 'ORG 405', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'PSIR 311', core: true, lec: { '': 'T14,R13,R14' } },
    { code: 'PSY 202', core: true, lec: { '': 'T15,T16,R15' }, type: 'L', grp: ['F16,F17', 'F10,F11', 'F14,F15'] },
    { code: 'CS 445', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'ECON 401', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'IE 305', core: true, lec: { A: 'M9,M10,W9', B: 'M11,W10,W11', C: 'M12,M13,W12' }, type: 'R', grp: ['F16,F17', 'F10,F11'] },
    { code: 'IE 451', core: true, lec: { '': 'T17,R16,R17' } },
    { code: 'OPIM 402', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'OPIM 410', core: true, lec: { '': 'T14,R13,R14' } },
  ],
});
