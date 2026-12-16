/* Gurobi timetable for VACD (gurobi_model.py: the Algorithm's rules as a mathematical model; objective = students x clashes).
   optimal: proven best; else bound = the lowest score still possible, minutes = solving time. */
window.GUROBI_ASSIGNMENT = Object.assign(window.GUROBI_ASSIGNMENT || {}, {
  vacd: { ...{"objective": 0, "bound": 0.0, "optimal": true, "minutes": 6.666978200276693e-05}, list: [
    { code: 'VA 201', lec: { '': 'M13,M14,W13,W14' } },
    { code: 'VA 203', lec: { '': 'M15,M16,W15,W16' } },
    { code: 'VA 301', lec: { '': 'M9,M10,W9,W10' } },
    { code: 'VA 303', lec: { '': 'T9,T10,R9' } },
    { code: 'VA 401', lec: { '': 'M11,M12,W11,W12' } },
    { code: 'VA 403', lec: { '': 'T11,R10,R11' } },
    { code: 'HART 292', lec: { '': 'T14,R13,R14' } },
    { code: 'VA 430', lec: { '': 'T15,T16,R15' } },
  ] },
});
