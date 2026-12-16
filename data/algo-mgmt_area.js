/* The Algorithm timetable for MGMT_AREA's required courses and core electives (This semester tab), next to SU's times and the Gurobi draft.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds).
   Rules: HUM 201/202 and SPS 303 keep SU's times; 4-hour lectures (MATH 212) on Mon/Wed 4-hour blocks (2 h + 2 h); two lectures that meet do so at exactly the same hours (not 4-hour lectures); lectures with a recitation on the six
   Mon/Wed blocks; other lectures on any block, Tue/Thu first; labs and recitations on Friday; no 08:40 or 18:40,
   Friday 12:40-14:30 free; an instructor, and sections of a course, never at the same time (MATH 212 has 4 four-hour blocks; PHYS 113 has 3 lab groups).
   Objective = students of both courses for every pair that clashes (same-year pairs that can be taken together); courses no one takes now are left out.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  mgmt_area: [
    { code: 'ECON 202', lec: { A: 'M9,M10,W9', B: 'M12,M13,W12', C: 'M14,W13,W14' }, type: 'R', grp: ['F9', 'F14', 'F15'] },
    { code: 'ECON 204', lec: { A: 'M15,M16,W15', B: 'M17,W16,W17', C: 'M9,M10,W9' }, type: 'R', grp: ['F16', 'F17', 'F9'] },
    { code: 'ENG 300', lec: { A: 'T9,T10,R9', B: 'T11,R10,R11', C: 'T14,R13,R14' } },
    { code: 'MGMT 201', lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F10'] },
    { code: 'MGMT 203', lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F11'] },
    // core electives
    { code: 'ACC 201', core: true, lec: { A: 'T15,T16,R15', B: 'T17,R16,R17', C: 'T9,T10,R9' } },
    { code: 'ACC 301', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'FIN 301', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F14'] },
    { code: 'FIN 401', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'MGMT 401', core: true, lec: { '': 'T14,R13,R14' } },
    { code: 'MGMT 402', core: true, lec: { '': 'T15,T16,R15' } },
    { code: 'MGMT 403', core: true, lec: { '': 'T17,R16,R17' } },
    { code: 'MKTG 301', core: true, lec: { A: 'M15,M16,W15', B: 'M17,W16,W17', C: 'T9,T10,R9', D: 'T11,R10,R11' } },
    { code: 'MKTG 402', core: true, lec: { '': 'M9,M10,W9' } },
    { code: 'OPIM 302', core: true, lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F15'] },
    { code: 'ORG 301', core: true, lec: { A: 'T12,T13,R12', B: 'T14,R13,R14' } },
    { code: 'ORG 302', core: true, lec: { '': 'M17,W16,W17' } },
    { code: 'OPIM 301', core: true, lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F16'] },
    // area electives
    { code: 'ECON 350', core: true, area: true, lec: { '': 'T9,T10,R9' } },
    { code: 'ECON 430', core: true, area: true, lec: { '': 'T15,T16,R15' } },
    { code: 'FIN 402', core: true, area: true, lec: { '': 'M14,W13,W14' } },
    { code: 'FIN 403', core: true, area: true, lec: { '': 'T17,R16,R17' } },
    { code: 'FIN 405', core: true, area: true, lec: { '': 'M9,M10,W9' } },
    { code: 'FIN 409', core: true, area: true, lec: { '': 'M12,M13,W12' } },
    { code: 'IE 405', core: true, area: true, lec: { '': 'T9,T10,R9' } },
    { code: 'IE 451', core: true, area: true, lec: { '': 'T11,R10,R11' } },
    { code: 'MGMT 301', core: true, area: true, lec: { '': 'T14,R13,R14' } },
    { code: 'MGMT 302', core: true, area: true, lec: { '': 'T14,R13,R14' } },
    { code: 'MGMT 309', core: true, area: true, lec: { '': 'M11,W10,W11' } },
    { code: 'MGMT 404', core: true, area: true, lec: { '': 'M17,W16,W17' } },
    { code: 'MGMT 410', core: true, area: true, lec: { '': 'M15,M16,W15' } },
    { code: 'MGMT 418', core: true, area: true, lec: { '': 'T12,T13,R12' } },
    { code: 'MGMT 423', core: true, area: true, lec: { '': 'M11,W10,W11' } },
    { code: 'MGMT 426', core: true, area: true, lec: { '': 'T15,T16,R15' } },
    { code: 'MGMT 495', core: true, area: true, lec: { '': 'M17,W16,W17' } },
    { code: 'MKTG 404', core: true, area: true, lec: { '': 'M12,M13,W12' } },
    { code: 'ORG 401', core: true, area: true, lec: { '': 'M17,W16,W17' } },
    { code: 'ORG 403', core: true, area: true, lec: { '': 'M9,M10,W9' } },
    { code: 'ORG 404', core: true, area: true, lec: { '': 'T17,R16,R17' } },
    { code: 'ORG 405', core: true, area: true, lec: { '': 'T11,R10,R11' } },
    { code: 'PSY 201', core: true, area: true, lec: { '': 'M15,M16,W15' } },
    { code: 'PSY 340', core: true, area: true, lec: { '': 'T15,T16,R15' } },
    { code: 'OPIM 390', core: true, area: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F17'] },
    { code: 'OPIM 401', core: true, area: true, lec: { '': 'T12,T13,R12' } },
    { code: 'OPIM 402', core: true, area: true, lec: { '': 'T17,R16,R17' } },
    { code: 'OPIM 410', core: true, area: true, lec: { '': 'M12,M13,W12' } },
  ],
});
