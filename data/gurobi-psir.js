/* Gurobi timetable for PSIR (gurobi_model.py: the Algorithm's rules as a mathematical model; objective = students x clashes).
   optimal: proven best; else bound = the lowest score still possible, minutes = solving time. */
window.GUROBI_ASSIGNMENT = Object.assign(window.GUROBI_ASSIGNMENT || {}, {
  psir: { ...{"objective": 0, "bound": 0.0, "optimal": true, "minutes": 6.66658083597819e-05}, list: [
    { code: 'ECON 202', lec: { 'A': 'M9,M10,W9', 'B': 'M12,M13,W12', 'C': 'M14,W13,W14' }, type: 'R', grp: ['F9', 'F14', 'F15'] },
    { code: 'IR 201', lec: { '': 'T9,T10,R9' } },
    { code: 'POLS 352', lec: { '': 'T11,R10,R11' } },
    { code: 'PSIR 311', lec: { '': 'T14,R13,R14' } },
    { code: 'POLS 455', lec: { '': 'T15,T16,R15' } },
    { code: 'SOC 201', lec: { '': 'T17,R16,R17' } },
    { code: 'IR 405', lec: { '': 'M15,M16,W15' } },
    { code: 'IR 489', lec: { '': 'M17,W16,W17' } },
  ] },
});
