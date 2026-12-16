/* Gurobi timetable for ECON_AREA (gurobi_model.py: the Algorithm's rules as a mathematical model; objective = students x clashes).
   optimal: proven best; else bound = the lowest score still possible, minutes = solving time. */
window.GUROBI_ASSIGNMENT = Object.assign(window.GUROBI_ASSIGNMENT || {}, {
  econ_area: { ...{"objective": 0, "bound": 0.0, "optimal": true, "minutes": 0.0002833366394042969}, list: [
    { code: 'ECON 201', lec: { 'A': 'M9,M10,W9', 'B': 'M12,M13,W12', 'C': 'M14,W13,W14' }, type: 'R', grp: ['F9', 'F14', 'F15'] },
    { code: 'ECON 202', lec: { 'A': 'M15,M16,W15', 'B': 'M17,W16,W17', 'C': 'M9,M10,W9' }, type: 'R', grp: ['F16', 'F17', 'F9'] },
    { code: 'ECON 204', lec: { 'A': 'M11,W10,W11', 'B': 'M12,M13,W12', 'C': 'M14,W13,W14' }, type: 'R', grp: ['F10', 'F11', 'F14'] },
    { code: 'MATH 203', lec: { 'A': 'M15,M16,W15', 'B': 'M17,W16,W17' }, type: 'R', grp: ['F15', 'F16', 'F17', 'F9'] },
    { code: 'MATH 306', lec: { 'A': 'M9,M10,W9', 'B': 'M11,W10,W11', 'C': 'M12,M13,W12' }, type: 'R', grp: ['F10', 'F11', 'F14', 'F15', 'F16', 'F17', 'F9'] },
    { code: 'ECON 301', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F10'] },
    { code: 'MATH 201', lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F11', 'F14', 'F15', 'F16'] },
    { code: 'MATH 204', lec: { 'A': 'M17,W16,W17', 'B': 'M9,M10,W9' }, type: 'R', grp: ['F17', 'F9', 'F10'] },
    { code: 'MATH 212', lec: { 'A': 'M11,M12,W11,W12', 'B': 'M13,M14,W13,W14', 'C': 'M9,M10,W9,W10', 'D': 'M15,M16,W15,W16' }, type: 'R', grp: ['F11', 'F14', 'F15', 'F16'] },
    { code: 'ECON 330', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F17'] },
    { code: 'ECON 350', lec: { '': 'T9,T10,R9' } },
    { code: 'ECON 430', lec: { '': 'T11,R10,R11' } },
    { code: 'ACC 201', lec: { 'A': 'T14,R13,R14', 'B': 'T15,T16,R15', 'C': 'T17,R16,R17' } },
    { code: 'ECON 494', lec: { '': 'T12,T13,R12' } },
    { code: 'ECON 401', lec: { '': 'T9,T10,R9' } },
  ] },
});
