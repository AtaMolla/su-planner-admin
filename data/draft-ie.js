/* Draft course assignment for IE's required courses and core electives (the Assignment tab). Not used by the block plans.
   Times come from ie_exact.py (Gurobi, new rules: labs on Friday like recitations, lectures without a recitation on Tue/Thu, sections of a course never at the same time),
   objective = students of both courses for every pair that clashes. Only same-year pairs count; courses no one takes now are left out.
   Clash score proven best (gap 0%); then as few hours as possible where a core meets a required class of its year (5-minute run).
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.DRAFT_ASSIGNMENT = {
  ie: [
    { code: 'ENS 208', lec: { A: 'T12,T13,R12', B: 'T9,T10,R9' } },
    { code: 'MATH 203', lec: { A: 'M11,W10,W11', B: 'M9,M10,W9' }, type: 'R', grp: ['F9', 'F10', 'F16', 'F17'] },
    { code: 'MATH 212', lec: { A: 'M9,M10,W9,W10', B: 'M11,M12,W11,W12', C: 'M16,M17,W16,W17', D: 'M14,M15,W14,W15' }, type: 'R', grp: ['F17', 'F10', 'F16', 'F9'] },
    { code: 'DSA 201', lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'F10,F11'] },
    { code: 'ENS 209', lec: { '': 'T15,T16,R15' }, type: 'L', grp: ['F16,F17', 'F9,F10'] },
    { code: 'IE 303', lec: { '': 'T12,T13,R12' } },
    { code: 'PHYS 113', lec: { A: 'T12,T13,R12', B: 'T9,T10,R9' }, type: 'L', grp: ['F9,F10', 'F16,F17', 'F9,F10', 'F16,F17'] },
    { code: 'IE 311', lec: { A: 'M15,M16,W15', B: 'M11,W10,W11' }, type: 'R', grp: ['F16,F17', 'F10,F11'] },
    { code: 'MATH 306', lec: { A: 'M15,M16,W15', B: 'M11,W10,W11', C: 'M9,M10,W9' }, type: 'R', grp: ['F16', 'F11', 'F10', 'F15', 'F14', 'F9', 'F17'] },
    { code: 'IE 305', lec: { A: 'M17,W16,W17', B: 'M15,M16,W15', C: 'M11,W10,W11' }, type: 'R', grp: ['F14,F15', 'F16,F17'] },
    { code: 'IE 312', lec: { A: 'M9,M10,W9', B: 'M11,W10,W11' }, type: 'R', grp: ['F16', 'F17'] },
    { code: 'IE 313', lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F9', 'F16', 'F17'] },
    { code: 'ENS 491', lec: {}, type: 'R', grp: ['F16,F17', 'F14,F15', 'F10,F11'] },
    // core electives
    { code: 'CS 201', core: true, lec: { A: 'M14,W13,W14', B: 'M12,M13,W12' }, type: 'R', grp: ['F10,F11', 'F16,F17', 'F14,F15'] },
    { code: 'ENRG 420', core: true, lec: { '': 'T17,R16,R17' } },
    { code: 'ENS 204', core: true, lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F14,F15', 'F10,F11'] },
    { code: 'ENS 205', core: true, lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'F10,F11'] },
    { code: 'IE 404', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'IE 413', core: true, lec: { '': 'T14,R13,R14' } },
    { code: 'MATH 204', core: true, lec: { A: 'M14,W13,W14', B: 'M17,W16,W17' }, type: 'R', grp: ['F15', 'F14', 'F11'] },
    { code: 'CS 204', core: true, lec: { '': 'T9,T10,R9' }, type: 'L', grp: ['F14,F15', 'F16,F17', 'F10,F11'] },
    { code: 'CS 306', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F11', 'F15'] },
    { code: 'DSA 210', core: true, lec: { A: 'M12,M13,W12', B: 'M17,W16,W17' }, type: 'R', grp: ['F14', 'F9', 'F15', 'F11'] },
    { code: 'IE 309', core: true, lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F10,F11', 'F14,F15'] },
    { code: 'IE 416', core: true, lec: { '': 'T15,T16,R15' }, type: 'L', grp: ['F14,F15'] },
    { code: 'CS 300', core: true, lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F10,F11', 'F14,F15'] },
    { code: 'IE 304', core: true, lec: { '': 'T9,T10,R9' } },
    { code: 'IE 401', core: true, lec: { '': 'T11,R10,R11' } },
    { code: 'IE 403', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'IE 405', core: true, lec: { '': 'T14,R13,R14' } },
    { code: 'IE 409', core: true, lec: { '': 'T15,T16,R15' } },
    { code: 'IE 451', core: true, lec: { '': 'T12,T13,R12' } },
    { code: 'CS 301', core: true, lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F10', 'F11'] },
    { code: 'IE 430', core: true, lec: { '': 'T17,R16,R17' } },
  ],
};
