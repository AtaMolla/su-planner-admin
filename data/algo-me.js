/* The Algorithm timetable for ME's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  me: [
    { code: 'CS 201', lec: { A: 'M9,M10,W9', B: 'M12,M13,W12' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'CS 412', lec: { A: 'M15,M16,W15,W16', B: 'M13,M14,W13,W14' }, type: 'R', grp: ['F9'] },
    { code: 'ENS 203', lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F11', 'F14'] },
    { code: 'ENS 204', lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F16,F17', 'F14,F15'] },
    { code: 'MATH 212', lec: { A: 'M15,M16,W15,W16', B: 'M13,M14,W13,W14', C: 'M11,M12,W11,W12', D: 'M9,M10,W9,W10' }, type: 'R', grp: ['F9', 'F10', 'F11', 'F15'] },
    { code: 'ME 301', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F16'] },
    { code: 'ME 303', lec: { '': 'T9,T10,R9' }, type: 'L', grp: ['F16,F17', 'F14,F15', 'F9,F10'] },
    { code: 'ME 425', lec: { '': 'T11,R10,R11' }, type: 'L', grp: ['F16,F17', 'F14,F15'] },
    { code: 'PHYS 113', lec: { A: 'T14,R13,R14', B: 'T15,T16,R15' }, type: 'L', grp: ['F16,F17', 'F9,F10', 'F14,F15'] },
    { code: 'ENS 491', lec: {}, type: 'R', grp: ['F16,F17', 'F9,F10', 'F14,F15'] },
    // core electives
    { code: 'CS 204', core: true, lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F16,F17', 'F9,F10', 'F14,F15'] },
    { code: 'CS 303', core: true, lec: { A: 'T9,T10,R9', B: 'T11,R10,R11' }, type: 'L', grp: ['F16,F17', 'F9,F10', 'F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'EE 321', core: true, lec: { '': 'T12,T13,R12' }, type: 'L', grp: ['F14,F15', 'F16,F17'] },
    { code: 'EE 407', core: true, lec: { '': 'T14,R13,R14' }, type: 'L', grp: ['F9,F10,F11', 'F9,F10,F11', 'F9,F10,F11', 'F15,F16,F17', 'F15,F16,F17', 'F15,F16,F17'] },
    { code: 'EE 423', core: true, lec: { '': 'T15,T16,R15' }, type: 'L', grp: ['F10,F11'] },
    { code: 'ENS 202', core: true, lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F14,F15'] },
    { code: 'ENS 205', core: true, lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F16,F17', 'F9,F10', 'F14,F15'] },
    { code: 'ENS 207', core: true, lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F10,F11'] },
    { code: 'ENS 209', core: true, lec: { '': 'T15,T16,R15' }, type: 'L', grp: ['F16,F17', 'F14,F15'] },
    { code: 'ENS 211', core: true, lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F16,F17', 'F9,F10'] },
    { code: 'IE 309', core: true, lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F14,F15', 'F16,F17'] },
    { code: 'ME 307', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F16,F17'] },
    { code: 'ME 308', core: true, lec: { '': 'T14,R13,R14' }, type: 'L', grp: ['F9,F10,F11', 'F9,F10,F11', 'F15,F16,F17', 'F15,F16,F17'] },
    { code: 'ME 405', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'ME 435', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'ME 408', core: true, lec: { '': 'T17,R16,R17' } },
  ],
});
