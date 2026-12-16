/* The Algorithm timetable for CS's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  cs: [
    { code: 'CS 201', lec: { A: 'M9,M10,W9', B: 'M12,M13,W12' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'CS 204', lec: { '': 'T9,T10,R9' }, type: 'L', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'CS 303', lec: { A: 'T11,R10,R11', B: 'T14,R13,R14' }, type: 'L', grp: ['F14,F15', 'F16,F17', 'F9,F10', 'F14,F15', 'F16,F17'] },
    { code: 'EE 321', lec: { '': 'T15,T16,R15' }, type: 'L', grp: ['F9,F10', 'F14,F15'] },
    { code: 'MATH 203', lec: { A: 'M14,W13,W14', B: 'M15,M16,W15' }, type: 'R', grp: ['F11', 'F9', 'F16', 'F17'] },
    { code: 'MATH 204', lec: { A: 'M17,W16,W17', B: 'M9,M10,W9' }, type: 'R', grp: ['F11', 'F9', 'F10'] },
    { code: 'MATH 212', lec: { A: 'M11,M12,W11,W12', B: 'M13,M14,W13,W14', C: 'M9,M10,W9,W10', D: 'M15,M16,W15,W16' }, type: 'R', grp: ['F11', 'F14', 'F15', 'F16'] },
    { code: 'PHYS 113', lec: { A: 'T17,R16,R17', B: 'T9,T10,R9' }, type: 'L', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'CS 300', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F14,F15', 'F16,F17'] },
    { code: 'CS 301', lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F11', 'F9'] },
    { code: 'CS 306', lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F11', 'F10'] },
    { code: 'CS 308', lec: { '': 'T11,R10,R11' }, type: 'L', grp: ['F14,F15,F16'] },
    { code: 'ENS 491', lec: {}, type: 'R', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    // core electives
    { code: 'CS 302', core: true, lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F11'] },
    { code: 'CS 401', core: true, lec: { '': 'T12,T13,R12' }, type: 'L', grp: ['F14,F15,F16'] },
    { code: 'CS 411', core: true, lec: { '': 'T14,R13,R14' } },
    { code: 'CS 412', core: true, lec: { A: 'M11,M12,W11,W12', B: 'M13,M14,W13,W14' }, type: 'R', grp: ['F17'] },
    { code: 'CS 419', core: true, lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F9,F10'] },
    { code: 'CS 449', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'DSA 210', core: true, lec: { A: 'M15,M16,W15', B: 'M17,W16,W17' }, type: 'R', grp: ['F11', 'F17', 'F9', 'F10'] },
    { code: 'ENS 210', core: true, lec: { '': 'M11,W10,W11' }, type: 'L', grp: ['F9,F10'] },
    { code: 'ENS 211', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F14,F15', 'F9,F10'] },
    { code: 'MATH 306', core: true, lec: { A: 'M9,M10,W9', B: 'M15,M16,W15', C: 'M17,W16,W17' }, type: 'R', grp: ['F11', 'F17', 'F16', 'F14', 'F15', 'F9', 'F10'] },
    { code: 'ME 425', core: true, lec: { '': 'M14,W13,W14' }, type: 'L', grp: ['F14,F15', 'F9,F10'] },
    { code: 'CS 305', core: true, lec: { '': 'T15,T16,R15' } },
    { code: 'CS 307', core: true, lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F11'] },
    { code: 'CS 310', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'CS 405', core: true, lec: { '': 'T12,T13,R12' }, type: 'L', grp: ['F9,F10'] },
    { code: 'CS 408', core: true, lec: { '': 'T14,R13,R14' }, type: 'L', grp: ['F14,F15', 'F9,F10'] },
    { code: 'CS 437', core: true, lec: { '': 'T17,R16,R17' } },
    { code: 'CS 445', core: true, lec: { '': 'M11,W10,W11' } },
    { code: 'CS 406', core: true, lec: { '': 'T15,T16,R15' } },
  ],
});
