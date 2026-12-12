/* Draft course assignment for IE's required courses (the Assignment tab). Not used by the block plans.
   Times: day letter (M T W R F) + start hour, e.g. "M9" = Monday 09:40-10:30.
   lec: section -> hours; grp: recitation (R) or lab (L) choices, a student takes one of them. */
window.DRAFT_ASSIGNMENT = {
  ie: [
    { code: 'ENS 208', lec: { A: 'T9,T10,R9', B: 'T12,T13,R12' } },
    { code: 'MATH 203', lec: { A: 'M12,M13,W12', B: 'M11,W10,W11' }, type: 'R', grp: ['F9', 'F17'] },
    { code: 'MATH 212', lec: { A: 'M9,M10,W9,W10', B: 'M15,M16,W15,W16', C: 'M12,M13,W12,W13' }, type: 'R', grp: ['F17', 'F11'] },
    { code: 'DSA 201', lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F14,F15', 'F16,F17'] },
    { code: 'ENS 209', lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F16,F17', 'T9,T10'] },
    { code: 'IE 303', lec: { '': 'T15,T16,R15' } },
    { code: 'PHYS 113', lec: { '': 'M14,W13,W14' }, type: 'L', grp: ['F14,F15', 'T12,T13'] },
    { code: 'IE 311', lec: { A: 'M9,M10,W9', B: 'M15,M16,W15' }, type: 'R', grp: ['F10,F11', 'F16,F17'] },
    { code: 'MATH 306', lec: { A: 'M12,M13,W12', B: 'M17,W16,W17', C: 'M9,M10,W9' }, type: 'R', grp: ['F9'] },
    { code: 'IE 305', lec: { A: 'M11,W10,W11', B: 'M12,M13,W12', C: 'M17,W16,W17' }, type: 'R', grp: ['F10,F11', 'F14,F15'] },
    { code: 'IE 312', lec: { A: 'M9,M10,W9', B: 'M15,M16,W15' }, type: 'R', grp: ['F9', 'F14'] },
    { code: 'IE 313', lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F9'] },
    { code: 'ENS 491', lec: {}, type: 'R', grp: ['F9,F10', 'F10,F11'] },
  ],
};
