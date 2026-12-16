/* Gurobi timetable for MGMT (gurobi_model.py: the Algorithm's rules as a mathematical model; objective = students x clashes).
   optimal: proven best; else bound = the lowest score still possible, minutes = solving time. */
window.GUROBI_ASSIGNMENT = Object.assign(window.GUROBI_ASSIGNMENT || {}, {
  mgmt: { ...{"objective": 0, "bound": 0.0, "optimal": true, "minutes": 0.0002833326657613119}, list: [
    { code: 'ECON 202', lec: { 'A': 'M9,M10,W9', 'B': 'M12,M13,W12', 'C': 'M14,W13,W14' }, type: 'R', grp: ['F9', 'F14', 'F15'] },
    { code: 'ECON 204', lec: { 'A': 'M15,M16,W15', 'B': 'M17,W16,W17', 'C': 'M9,M10,W9' }, type: 'R', grp: ['F16', 'F17', 'F9'] },
    { code: 'ENG 300', lec: { 'A': 'T9,T10,R9', 'B': 'T11,R10,R11', 'C': 'T14,R13,R14' } },
    { code: 'MGMT 201', lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F10'] },
    { code: 'MGMT 203', lec: { '': 'M12,M13,W12' }, type: 'R', grp: ['F11'] },
    { code: 'ACC 201', lec: { 'A': 'T15,T16,R15', 'B': 'T17,R16,R17', 'C': 'T9,T10,R9' } },
    { code: 'ACC 301', lec: { '': 'T11,R10,R11' } },
    { code: 'FIN 301', lec: { '': 'M14,W13,W14' }, type: 'R', grp: ['F14'] },
    { code: 'FIN 401', lec: { '': 'T12,T13,R12' } },
    { code: 'MGMT 401', lec: { '': 'T14,R13,R14' } },
    { code: 'MGMT 402', lec: { '': 'T15,T16,R15' } },
    { code: 'MGMT 403', lec: { '': 'T17,R16,R17' } },
    { code: 'MKTG 301', lec: { 'A': 'M15,M16,W15', 'B': 'M17,W16,W17', 'C': 'T9,T10,R9', 'D': 'T11,R10,R11' } },
    { code: 'MKTG 402', lec: { '': 'M9,M10,W9' } },
    { code: 'OPIM 302', lec: { '': 'M15,M16,W15' }, type: 'R', grp: ['F15'] },
    { code: 'ORG 301', lec: { 'A': 'T12,T13,R12', 'B': 'T14,R13,R14' } },
    { code: 'ORG 302', lec: { '': 'M17,W16,W17' } },
    { code: 'OPIM 301', lec: { '': 'M11,W10,W11' }, type: 'R', grp: ['F16'] },
  ] },
});
