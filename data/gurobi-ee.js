/* Gurobi timetable for EE (gurobi_model.py: the Algorithm's rules as a mathematical model; objective = students x clashes).
   optimal: proven best; else bound = the lowest score still possible, minutes = solving time. */
window.GUROBI_ASSIGNMENT = Object.assign(window.GUROBI_ASSIGNMENT || {}, {
  ee: { ...{"objective": 79, "bound": 79.0, "optimal": true, "minutes": 0.04244999885559082}, list: [
    { code: 'EE 321', lec: { '': 'T14,R13,R14' }, type: 'L', grp: ['F14,F15', 'F9,F10'] },
    { code: 'ENS 203', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F17', 'F15'] },
    { code: 'ENS 211', lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F14,F15', 'F10,F11'] },
    { code: 'MATH 203', lec: { 'A': 'M15,M16,W15', 'B': 'M9,M10,W9' }, type: 'R', grp: ['F11', 'F17', 'F9', 'F16'] },
    { code: 'MATH 204', lec: { 'A': 'M11,W10,W11', 'B': 'M17,W16,W17' }, type: 'R', grp: ['F14', 'F11', 'F17'] },
    { code: 'MATH 212', lec: { 'A': 'M11,M12,W11,W12', 'B': 'M13,M14,W13,W14', 'C': 'M15,M16,W15,W16', 'D': 'M9,M10,W9,W10' }, type: 'R', grp: ['F15', 'F10', 'F17', 'F14'] },
    { code: 'PHYS 113', lec: { 'A': 'T15,T16,R15', 'B': 'T14,R13,R14' }, type: 'L', grp: ['F9,F10', 'F14,F15', 'F16,F17'] },
    { code: 'ENS 491', lec: {  }, type: 'R', grp: ['F16,F17', 'F14,F15', 'F10,F11'] },
    { code: 'CS 201', lec: { 'A': 'M9,M10,W9', 'B': 'M17,W16,W17' }, type: 'R', grp: ['F16,F17', 'F10,F11', 'F14,F15'] },
    { code: 'CS 204', lec: { '': 'T12,T13,R12' }, type: 'L', grp: ['F9,F10', 'F14,F15', 'F16,F17'] },
    { code: 'EE 234', lec: { '': 'M9,M10,W9' } },
    { code: 'EE 303', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F14,F15'] },
    { code: 'EE 307', lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F10,F11', 'F16,F17'] },
    { code: 'EE 311', lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F11'] },
    { code: 'EE 313', lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F16,F17'] },
    { code: 'EE 401', lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F9,F10'] },
    { code: 'EE 409', lec: { '': 'T15,T16,R15' } },
    { code: 'EE 411', lec: { '': 'T9,T10,R9' }, type: 'L', grp: ['F9,F10'] },
    { code: 'EE 414', lec: { '': 'M17,W16,W17' }, type: 'R', grp: ['F11'] },
    { code: 'EE 423', lec: { '': 'T11,R10,R11' }, type: 'L', grp: ['F9,F10'] },
    { code: 'EE 403', lec: { '': 'M9,M10,W9' }, type: 'R', grp: ['F16,F17'] },
    { code: 'EE 407', lec: { '': 'T17,R16,R17' }, type: 'L', grp: ['F9,F10,F11', 'F14,F15,F16', 'F14,F15,F16', 'F9,F10,F11', 'F14,F15,F16', 'F9,F10,F11'] },
  ] },
});
