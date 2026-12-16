/* Gurobi timetable for PSY_AREA (gurobi_model.py: the Algorithm's rules as a mathematical model; objective = students x clashes).
   optimal: proven best; else bound = the lowest score still possible, minutes = solving time. */
window.GUROBI_ASSIGNMENT = Object.assign(window.GUROBI_ASSIGNMENT || {}, {
  psy_area: { ...{"objective": 0, "bound": 0.0, "optimal": true, "minutes": 0.00011666615804036458}, list: [
    { code: 'PSY 201', lec: { '': 'T9,T10,R9' } },
    { code: 'PSY 202', lec: { '': 'T11,R10,R11' }, type: 'L', grp: ['F14,F15', 'F16,F17', 'F9,F10'] },
    { code: 'PSY 310', lec: { '': 'T14,R13,R14' } },
    { code: 'PSY 320', lec: { '': 'T15,T16,R15' } },
    { code: 'PSY 340', lec: { '': 'T17,R16,R17' } },
    { code: 'PSY 350', lec: { '': 'M9,M10,W9' } },
    { code: 'PHIL 300', lec: { '': 'M12,M13,W12' } },
    { code: 'ORG 302', lec: { '': 'M14,W13,W14' } },
    { code: 'PSY 311', lec: { '': 'M15,M16,W15' } },
    { code: 'PSY 314', lec: { '': 'M17,W16,W17' } },
    { code: 'PSY 315', lec: { '': 'T9,T10,R9' } },
    { code: 'PSY 360', lec: { '': 'T12,T13,R12' } },
    { code: 'PSY 407', lec: { '': 'T11,R10,R11' } },
    { code: 'PSY 412', lec: { '': 'M11,W10,W11' } },
    { code: 'PSY 416', lec: { '': 'T14,R13,R14' } },
    { code: 'PSY 445', lec: { '': 'T15,T16,R15' } },
  ] },
});
