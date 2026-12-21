/* The Algorithm timetable for the first-year courses (all programs), next to SU's times on the This semester tab; also used by Room assignment.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds); data: export_first.js.
   Rules as for the other years, but: 2-hour lectures take the 2-hour day of a block; recitations on Friday or Tue/Thu; CIP 101 groups are 3 hours;
   it goes where the Combined timetable of the same kind leaves big rooms free (first: Algorithm, required + core; first_area, first_free;
   first_gurobi...: Gurobi's); an instructor's upper-year hours are taken; at any hour no more lectures of n+ students than SU has rooms of n+ seats.
   lec: section -> hours; grp: recitation (R), discussion (D) or CIP group (N) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  first_gurobi_area: [
    { code: 'IF 100', lec: { A: 'W13,W14', B: 'M12,M13', C: 'W10,W11' }, type: 'R', grp: ['F9,F10', 'F14,F15', 'F16,F17', 'T15,T16', 'R16,R17', 'F9,F10', 'F14,F15', 'F16,F17', 'T9,T10', 'R10,R11'] },
    { code: 'NS 101', lec: { A: 'M9,M10', B: 'M9,M10', C: 'W16,W17', D: 'W10,W11', E: 'W16,W17', F: 'W13,W14', G: 'M15,M16', H: 'M15,M16' }, type: 'R', grp: ['T12,T13', 'R13,R14', 'T15,T16', 'R16,R17'] },
    { code: 'SPS 101', lec: { A: 'M12,M13', B: 'M9,M10', C: 'W10,W11' }, type: 'D', grp: ['F9,F10', 'F14,F15', 'F16,F17', 'T9,T10', 'R10,R11', 'T12,T13'] },
    { code: 'MATH 101', lec: { A: 'M14,W13,W14', B: 'M9,M10,W9', C: 'M15,M16,W15' }, type: 'R', grp: ['R13,R14', 'T15,T16', 'R16,R17'] },
    { code: 'HIST 191', lec: { A: 'T9,T10', B: 'T12,T13', Y: 'R13,R14' } },
    { code: 'TLL 101', lec: { 'A1Y': 'T9,T10', 'A2': 'R10,R11', 'B1Y': 'T12,T13', 'B2': 'R13,R14', 'B3': 'T15,T16', 'B4': 'R16,R17', 'B5': 'W10,W11', 'C1Y': 'W16,W17', 'C2': 'T9,T10', 'C3': 'T12,T13', 'C4': 'R10,R11', 'C5': 'R13,R14', 'D1': 'T15,T16', 'D2': 'M9,M10', 'D3': 'R16,R17', 'D4': 'W10,W11', 'E1': 'M12,M13', 'E2': 'W13,W14', 'E3': 'M15,M16', 'F1': 'W16,W17', 'F2': 'T9,T10', 'F3': 'T12,T13', 'G1': 'R10,R11', 'G2': 'R13,R14', 'H1Y': 'T15,T16', 'H2': 'R16,R17', 'K1Y': 'M9,M10', 'K2': 'W10,W11', 'K3': 'M12,M13', 'K4': 'W13,W14', 'L1Y': 'M15,M16', 'L2': 'W16,W17', 'L3': 'M9,M10', 'L4': 'W13,W14' } },
    { code: 'CIP 101', lec: {}, type: 'N', grp: ['F9,F10,F11', 'F14,F15,F16', 'T9,T10,T11', 'R9,R10,R11'] },
    { code: 'HIST 192', lec: { Y: 'T12,T13', '0': 'R10,R11' } },
    { code: 'MATH 102', lec: { A: 'M12,M13,W12', B: 'M15,M16,W15' }, type: 'R', grp: ['F9,F10', 'F14,F15', 'F16,F17'] },
    { code: 'SPS 102', lec: { A: 'W13,W14', B: 'W16,W17' }, type: 'D', grp: ['F9,F10', 'F14,F15', 'F16,F17', 'R13,R14'] },
    { code: 'NS 102', lec: { A: 'M12,M13', B: 'W10,W11', C: 'M15,M16', D: 'W16,W17' }, type: 'R', grp: ['F9,F10', 'F14,F15', 'F16,F17'] },
    { code: 'TLL 102', lec: { 'A1': 'T15,T16', 'A2': 'R16,R17', 'B1Y': 'M12,M13', 'B2': 'T9,T10', 'C1': 'R10,R11', 'C2': 'T12,T13', 'D1': 'R13,R14', 'D2': 'T15,T16', 'D3': 'M9,M10', 'E1': 'R16,R17', 'E2': 'W10,W11', 'E3': 'M12,M13', F: 'W13,W14', G: 'M15,M16', H: 'W16,W17' } },
    { code: 'AL 102', lec: { 'A1': 'T12,T13,R12', 'A2': 'T14,R13,R14', 'A3': 'T15,T16,R15', 'A4': 'T17,R16,R17', 'B1': 'M9,M10,W9', 'B2': 'M11,W10,W11', 'B3': 'M12,M13,W12', 'B4': 'M14,W13,W14', 'C1': 'M15,M16,W15', 'C2': 'M17,W16,W17', 'C3': 'T9,T10,R9', 'C4': 'T11,R10,R11', 'D1': 'T14,R13,R14', 'D2': 'T12,T13,R12', 'D3': 'T17,R16,R17', 'D4': 'T15,T16,R15' } },
    { code: 'TUR 101', lec: { A: 'M9,M10,W9', B: 'M11,W10,W11', C: 'M12,M13,W12', D: 'M14,W13,W14' } },
    { code: 'TUR 102', lec: { '': 'M15,M16,W15' } },
  ],
});
