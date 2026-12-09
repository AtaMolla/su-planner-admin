/* Block plans: one week grid per program and suggested-plan semester (blocks.html).
   Key "program|semester": semester 0 = Year 1 Fall, 1 = Year 1 Spring … 7 = Year 4 Spring.
   grid = 11 rows (08:40 … 18:40) × 5 days (Mon … Fri); a cell holds course codes, several split by " / ".
   Edits on the page are kept in the browser; "Download data file" writes this file again. */
window.BLOCK_PLANS = {
  "ie|0": {
    "note": "First-year courses keep SU's times (locked). One clash-free set of SU sections: SPS 101 A, HIST 191 A, IF 100 A + R C1, MATH 101 A + R B1, NS 101 C + R B1, SPS 101 D A1, TLL 101 E1. CIP 101N has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["HIST 191", "SPS 101", "", "", ""],
      ["HIST 191", "SPS 101", "", "NS 101 R", "MATH 101 R"],
      ["", "MATH 101", "", "NS 101 R", "MATH 101 R"],
      ["MATH 101", "IF 100", "TLL 101", "IF 100 R", "PRAYER"],
      ["MATH 101", "IF 100", "TLL 101", "IF 100 R", "PRAYER"],
      ["NS 101", "SPS 101 D", "", "", ""],
      ["NS 101", "SPS 101 D", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "ie|1": {
    "note": "First-year courses keep SU's times (locked). One clash-free set of SU sections: MATH 102 A + R B1, SPS 102 A + D A1, HIST 192 A, NS 102 C + R B1, AL 102 B1, TLL 102 E1.",
    "grid": [
      ["", "", "", "", ""],
      ["HIST 192", "SPS 102", "", "AL 102", ""],
      ["HIST 192", "SPS 102", "", "NS 102 R", "MATH 102 R"],
      ["", "MATH 102", "", "NS 102 R", "MATH 102 R"],
      ["MATH 102", "AL 102", "TLL 102", "", "PRAYER"],
      ["MATH 102", "AL 102", "TLL 102", "", "PRAYER"],
      ["NS 102", "SPS 102 D", "", "", ""],
      ["NS 102", "SPS 102 D", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "ie|2": {
    "note": "MATH 212 (4 h) takes a whole Mon/Wed block; 11:40 left free for lunch. Core options CS 201, DSA 210, MATH 204 never clash with required courses. PROJ 201 has no fixed time. Recitations, labs and HUM discussion on Friday.",
    "grid": [
      ["", "", "", "", ""],
      ["MATH 212", "ENS 208", "MATH 212", "ENS 208", "MATH 203 R"],
      ["MATH 212", "ENS 208", "MATH 212", "HUM 201", "MATH 212 R"],
      ["", "", "", "HUM 201", "DSA 210 R"],
      ["MATH 203", "", "MATH 203", "", "PRAYER"],
      ["MATH 203", "", "CS 201", "", "PRAYER"],
      ["CS 201", "", "CS 201", "", "CS 201 R"],
      ["DSA 210", "", "DSA 210", "", "CS 201 R"],
      ["DSA 210", "", "MATH 204", "", "MATH 204 R"],
      ["MATH 204", "", "MATH 204", "", "HUM 201 D"],
      ["", "", "", "", ""]
    ]
  },
  "ie|3": {
    "note": "4 required courses with recitations/labs on Mon/Wed blocks 1-2; their recitations fill Friday (7 h). Cores without recitation on Tue/Thu, at the same hours as in Fall where the course runs both terms (IE 304, IE 401, IE 404, IE 405). Pick any 2.",
    "grid": [
      ["", "", "", "", ""],
      ["IE 311", "IE 304", "IE 311", "IE 304", "MATH 306 R"],
      ["IE 311", "IE 304", "DSA 201", "IE 401", "IE 311 R"],
      ["DSA 201", "IE 401", "DSA 201", "IE 401", "IE 311 R"],
      ["MATH 306", "IE 404", "MATH 306", "IE 404", "PRAYER"],
      ["MATH 306", "IE 404", "ENS 209", "IE 405", "PRAYER"],
      ["ENS 209", "IE 405", "ENS 209", "IE 405", "DSA 201 R"],
      ["", "ENS 311", "", "ENS 311", "DSA 201 R"],
      ["", "ENS 311", "", "IE 454", "ENS 209 L"],
      ["", "IE 454", "", "IE 454", "ENS 209 L"],
      ["", "", "", "", ""]
    ]
  },
  "ie|4": {
    "note": "Required with recitation/lab on Mon/Wed, cores on Tue/Thu, recitations and labs on Friday. IE 303 (no recitation) takes the Mon/Wed spot ENS 209 had: the curriculum puts ENS 209 in Year 2 Spring.",
    "grid": [
      ["", "", "", "", ""],
      ["IE 312", "IE 304", "IE 312", "IE 304", "IE 312 R"],
      ["IE 312", "IE 304", "IE 305", "IE 401", "IE 305 R"],
      ["IE 305", "IE 401", "IE 305", "IE 401", "IE 305 R"],
      ["IE 303", "IE 404", "IE 303", "IE 404", "PRAYER"],
      ["IE 303", "IE 404", "PHYS 113", "IE 405", "PRAYER"],
      ["PHYS 113", "IE 405", "PHYS 113", "IE 405", "PHYS 113 L"],
      ["", "", "", "", "PHYS 113 L"],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "ie|5": {
    "note": "IE 313 and core IE 309 (both with recitation) on Mon/Wed block 3. Other cores on Tue/Thu, same hours as in Year 2 Spring. SPS 303 is a university course: kept at SU's time. Needs 4 cores: 7 options, none clash.",
    "grid": [
      ["", "", "", "", ""],
      ["", "IE 304", "", "IE 304", "IE 313 R"],
      ["", "IE 304", "", "IE 401", "SPS 303"],
      ["", "IE 401", "", "IE 401", "SPS 303"],
      ["", "IE 404", "", "IE 404", "PRAYER"],
      ["", "IE 404", "", "IE 405", "PRAYER"],
      ["", "IE 405", "", "IE 405", "SPS 303 D"],
      ["IE 313", "ENS 311", "IE 313", "ENS 311", "IE 309 R"],
      ["IE 313", "ENS 311", "IE 309", "IE 454", "IE 309 R"],
      ["IE 309", "IE 454", "IE 309", "IE 454", ""],
      ["", "", "", "", ""]
    ]
  },
  "ie|6": {
    "note": "ENS 491 has no fixed lecture time; its recitation on Friday. Area and free electives are other departments' courses: the placeholders show where they should go. Tue/Thu blocks 1-2 stay open for IE cores.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", "ENS 491 R"],
      ["AREA A", "", "AREA B", "", "ENS 491 R"],
      ["AREA B", "", "AREA B", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "FREE A", "", "PRAYER"],
      ["FREE A", "", "FREE A", "", ""],
      ["", "FREE B", "", "FREE B", ""],
      ["", "FREE B", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "ie|7": {
    "note": "ENS 492 has no fixed time. 3 free electives (placeholders) on Mon/Wed; Tue/Thu stay open for IE cores.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "", "", "PRAYER"],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  }
};
