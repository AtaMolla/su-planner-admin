/* The Algorithm timetable for the first-year courses (all programs), next to SU's times on the This semester tab; also used by Room assignment.
   Times come from ie_fast.py (no solver: classes placed one by one, each at the next allowed time, in rounds); data: export_first.js.
   Rules as for the other years, but: 2-hour lectures take the 2-hour day of a block; recitations on Friday or Tue/Thu; CIP 101 groups are 3 hours;
   an instructor's upper-year hours are taken; at any hour no more lectures of n+ students than SU has rooms of n+ seats.
   lec: section -> hours; grp: recitation (R), discussion (D) or CIP group (N) choices, a student takes one of them. */
window.ALGO_ASSIGNMENT = Object.assign(window.ALGO_ASSIGNMENT || {}, {
  first: [
    { code: 'IF 100', lec: { A: 'M9,M10', B: 'W10,W11', C: 'M12,M13' }, type: 'R', grp: ['F9,F10', 'F14,F15', 'F16,F17', 'T9,T10', 'R10,R11', 'T12,T13', 'R13,R14', 'T15,T16', 'R16,R17', 'F9,F10'] },
    { code: 'NS 101', lec: { A: 'W13,W14', B: 'M15,M16', C: 'W16,W17', D: 'M9,M10', E: 'W10,W11', F: 'M12,M13', G: 'W13,W14', H: 'M15,M16' }, type: 'R', grp: ['F14,F15', 'F16,F17', 'T9,T10', 'R10,R11'] },
    { code: 'SPS 101', lec: { A: 'W16,W17', B: 'M9,M10', C: 'W10,W11' }, type: 'D', grp: ['T12,T13', 'R13,R14', 'T15,T16', 'R16,R17', 'F9,F10', 'F14,F15'] },
    { code: 'MATH 101', lec: { A: 'M12,M13,W12', B: 'M14,W13,W14', C: 'M15,M16,W15' }, type: 'R', grp: ['F16,F17', 'T9,T10', 'R10,R11'] },
    { code: 'HIST 191', lec: { A: 'T12,T13', B: 'R13,R14', Y: 'T15,T16' } },
    { code: 'TLL 101', lec: { 'A1Y': 'R16,R17', 'A2': 'W16,W17', 'B1Y': 'T9,T10', 'B2': 'R10,R11', 'B3': 'T12,T13', 'B4': 'R13,R14', 'B5': 'T15,T16', 'C1Y': 'R16,R17', 'C2': 'M9,M10', 'C3': 'W10,W11', 'C4': 'M12,M13', 'C5': 'W13,W14', 'D1': 'M15,M16', 'D2': 'W16,W17', 'D3': 'T9,T10', 'D4': 'R10,R11', 'E1': 'T12,T13', 'E2': 'T15,T16', 'E3': 'R13,R14', 'F1': 'M9,M10', 'F2': 'R16,R17', 'F3': 'W10,W11', 'G1': 'M12,M13', 'G2': 'W13,W14', 'H1Y': 'M15,M16', 'H2': 'W16,W17', 'K1Y': 'T9,T10', 'K2': 'R10,R11', 'K3': 'T12,T13', 'K4': 'T15,T16', 'L1Y': 'R13,R14', 'L2': 'M9,M10', 'L3': 'W10,W11', 'L4': 'M12,M13' } },
    { code: 'CIP 101', lec: {}, type: 'N', grp: ['F9,F10,F11', 'R15,R16,R17', 'F14,F15,F16', 'T9,T10,T11'] },
    { code: 'HIST 192', lec: { Y: 'W13,W14', '0': 'M15,M16' } },
    { code: 'MATH 102', lec: { A: 'M17,W16,W17', B: 'M9,M10,W9' }, type: 'R', grp: ['F9,F10', 'F14,F15', 'F16,F17'] },
    { code: 'SPS 102', lec: { A: 'W10,W11', B: 'M12,M13' }, type: 'D', grp: ['F9,F10', 'F14,F15', 'F16,F17', 'R10,R11'] },
    { code: 'NS 102', lec: { A: 'W13,W14', B: 'M15,M16', C: 'W16,W17', D: 'M9,M10' }, type: 'R', grp: ['F9,F10', 'F14,F15', 'F16,F17'] },
    { code: 'TLL 102', lec: { 'A1': 'T12,T13', 'A2': 'R13,R14', 'B1Y': 'T15,T16', 'B2': 'R16,R17', 'C1': 'T9,T10', 'C2': 'R10,R11', 'D1': 'R13,R14', 'D2': 'T12,T13', 'D3': 'T15,T16', 'E1': 'W10,W11', 'E2': 'R16,R17', 'E3': 'M12,M13', F: 'W13,W14', G: 'M15,M16', H: 'W16,W17' } },
    { code: 'AL 102', lec: { 'A1': 'T9,T10,R9', 'A2': 'T12,T13,R12', 'A3': 'T14,R13,R14', 'A4': 'T17,R16,R17', 'B1': 'M9,M10,W9', 'B2': 'M11,W10,W11', 'B3': 'M12,M13,W12', 'B4': 'M14,W13,W14', 'C1': 'M15,M16,W15', 'C2': 'M17,W16,W17', 'C3': 'T9,T10,R9', 'C4': 'T11,R10,R11', 'D1': 'T12,T13,R12', 'D2': 'T14,R13,R14', 'D3': 'T15,T16,R15', 'D4': 'M9,M10,W9' } },
    { code: 'TUR 101', lec: { A: 'T17,R16,R17', B: 'M11,W10,W11', C: 'M12,M13,W12', D: 'M14,W13,W14' } },
    { code: 'TUR 102', lec: { '': 'M15,M16,W15' } },
  ],
});
