/* Block plans: one week grid per program and suggested-plan semester (blocks.html).
   Key "program|semester": semester 0 = Year 1 Fall, 1 = Year 1 Spring … 7 = Year 4 Spring.
   grid = 11 rows (08:40 … 18:40) × 5 days (Mon … Fri); a cell holds course codes, several split by " / ".
   Edits on the page are kept in the browser; "Download data file" writes this file again. */
window.BLOCK_PLANS = {
  "bio|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "bio|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "bio|2": {
    "note": "NS 207 (lab) on Mon/Wed, NS 201 (no recitation) on Tue/Thu, CHEM 212 at MAT's time (lab Thu 16:40). NS 207 is only in SU's Spring timetable, so its hours are Spring's. 1 core: MATH 203-B, ENS 205 (shared times) or BIO 363 (Tue/Thu). University course: HUM 201, 202, 207 at this year's SU times. PROJ 201 has no fixed time. Labs only on Friday: CHEM 212 L moved to Fri 10:40–12:30.",
    "grid": [
      ["", "", "", "", ""],
      ["NS 207", "NS 201", "NS 207", "NS 201", "MATH 203-1 R"],
      ["NS 207", "NS 201", "MATH 203-B / HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D", "CHEM 212 L"],
      ["MATH 203-B", "", "MATH 203-B / HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D", "CHEM 212 L"],
      ["ENS 205", "BIO 363 / HUM 201", "ENS 205", "BIO 363", "PRAYER"],
      ["ENS 205", "BIO 363 / HUM 201", "", "", "PRAYER"],
      ["", "HUM 207", "", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "ENS 205 R"],
      ["", "HUM 207", "", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "ENS 205 R"],
      ["", "", "CHEM 212", "", "NS 207 L"],
      ["CHEM 212", "", "CHEM 212", "", "NS 207 L"],
      ["", "", "", "", ""]
    ]
  },
  "bio|3": {
    "note": "BIO 321, BIO 303, BIO 335 (3 h labs) on Mon/Wed. Three 3 h labs don't fit in Friday's 7 hours, so BIO 303's lab is on Thursday 14:40–17:30 (SU's day for it). All three are only in SU's Fall timetable, so their hours are Fall's. 2 cores: BIO 460, PHYS 412 (Mon/Wed) or BIO 436, BIO 446, BIO 467 (Tue/Thu).",
    "grid": [
      ["", "", "", "", ""],
      ["BIO 321", "BIO 436", "BIO 321", "BIO 436", "BIO 321 L"],
      ["BIO 321", "BIO 436", "", "BIO 446", "BIO 321 L"],
      ["", "BIO 446", "", "BIO 446", "BIO 321 L"],
      ["BIO 303", "BIO 467", "BIO 303", "BIO 467", "PRAYER"],
      ["BIO 303", "BIO 467", "BIO 460", "", "PRAYER"],
      ["BIO 460", "", "BIO 460", "BIO 303 L", "BIO 335 L"],
      ["BIO 335", "", "BIO 335", "BIO 303 L", "BIO 335 L"],
      ["BIO 335", "", "PHYS 412", "BIO 303 L", "BIO 335 L"],
      ["PHYS 412", "", "PHYS 412", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "bio|4": {
    "note": "BIO 301, BIO 332 (3 h labs) and ENS 210 on Mon/Wed. The two 3 h labs take Friday, so ENS 210's lab is on Thursday 16:40–18:30. BIO 301 and BIO 332 are only in SU's Spring timetable, so their hours are Spring's. 2 cores: BIO 423 (Mon/Wed) or BIO 407, BIO 363 (same time as Year 2), BIO 444 (Tue/Thu). More core electives placed here so every core course has a time and runs in both terms: BIO 304, BIO 308, BIO 415, BIO 452, BIO 468, NS 208. BIO 304, BIO 308, BIO 415, BIO 452, BIO 468, NS 208 have no time in SU's timetable this year, so 3 h of lecture is assumed. Labs only on Friday: ENS 210 L moved to Fri 17:40–19:30 (the only Friday time left).",
    "grid": [
      ["", "", "", "", ""],
      ["BIO 301", "BIO 304 / BIO 415", "BIO 301", "BIO 304 / BIO 415", "BIO 301 L"],
      ["BIO 301", "BIO 304 / BIO 415", "BIO 423", "BIO 407 / BIO 452", "BIO 301 L"],
      ["BIO 423", "BIO 407 / BIO 452", "BIO 423", "BIO 407 / BIO 452", "BIO 301 L"],
      ["BIO 332", "BIO 363 / BIO 468", "BIO 332", "BIO 363 / BIO 468", "PRAYER"],
      ["BIO 332", "BIO 363 / BIO 468", "", "BIO 308 / NS 208", "PRAYER"],
      ["", "BIO 308 / NS 208", "", "BIO 308 / NS 208", "BIO 332 L"],
      ["ENS 210", "BIO 444", "ENS 210", "BIO 444", "BIO 332 L"],
      ["ENS 210", "BIO 444", "", "", "BIO 332 L"],
      ["", "", "", "", "ENS 210 L"],
      ["", "", "", "", "ENS 210 L"]
    ]
  },
  "bio|5": {
    "note": "NS 216 (no recitation) on Tue/Thu. SPS 303 keeps this year's SU times and discussion groups. 4 cores from 5, at the same times as Year 2: BIO 460, PHYS 412 (Mon/Wed), BIO 436, BIO 446, BIO 467 (Tue/Thu). BIO 310 is not an option here: its lab meets SPS 303. More core electives placed here so every core course has a time and runs in both terms: MATH 202.",
    "grid": [
      ["", "", "", "", ""],
      ["MATH 202", "BIO 436", "MATH 202", "BIO 436", "MATH 202 R"],
      ["MATH 202", "BIO 436", "", "BIO 446", "SPS 303-A / SPS 303-B"],
      ["", "BIO 446", "", "BIO 446", "SPS 303-A / SPS 303-B"],
      ["", "BIO 467", "", "BIO 467", "PRAYER"],
      ["", "BIO 467", "BIO 460", "", "PRAYER"],
      ["BIO 460", "", "BIO 460", "", "SPS 303-1 D"],
      ["", "NS 216", "", "NS 216", "SPS 303-2 D"],
      ["", "NS 216", "PHYS 412", "", "SPS 303-3 D"],
      ["PHYS 412", "", "PHYS 412", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "bio|6": {
    "note": "ENS 491 has no fixed lecture time; its recitation on Friday (same as IE). 1 core: BIO 407, BIO 363, BIO 444 (Tue/Thu, same times as Year 3). Area and free electives are other departments' courses: placeholders show where they should go. More core electives placed here so every core course has a time and runs in both terms: BIO 306, BIO 421.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", "ENS 491 R"],
      ["AREA A", "", "AREA B", "BIO 407", "ENS 491 R"],
      ["AREA B", "BIO 407", "AREA B", "BIO 407", ""],
      ["AREA C", "BIO 363", "AREA C", "BIO 363", "PRAYER"],
      ["AREA C", "BIO 363", "BIO 306", "", "PRAYER"],
      ["BIO 306", "", "BIO 306", "", "BIO 306 L / BIO 421 L"],
      ["FREE A", "BIO 444", "FREE A", "BIO 444", "BIO 306 L / BIO 421 L"],
      ["FREE A", "BIO 444", "BIO 421", "", "BIO 306 L / BIO 421 L"],
      ["BIO 421", "", "BIO 421", "", "BIO 306 L"],
      ["", "", "", "", ""]
    ]
  },
  "bio|7": {
    "note": "ENS 492 has no fixed time. 4 free electives (placeholders) on Mon/Wed. More core electives placed here so every core course has a time and runs in both terms: BIO 310, BIO 322, CHEM 301, CHEM 302.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", "BIO 310 L / CHEM 302 L"],
      ["FREE A", "", "FREE B", "", "BIO 310 L / CHEM 302 L"],
      ["FREE B", "", "FREE B", "", "CHEM 302 L"],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", "BIO 322 R"],
      ["BIO 310 / CHEM 301", "", "BIO 310 / CHEM 301", "", "BIO 322 R / CHEM 301 L"],
      ["BIO 310 / CHEM 301", "", "BIO 322 / CHEM 302", "", "CHEM 301 L"],
      ["BIO 322 / CHEM 302", "", "BIO 322 / CHEM 302", "", "CHEM 301 L"],
      ["", "", "", "", ""]
    ]
  },
  "cs|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "cs|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "cs|2": {
    "note": "4 required courses with recitations/labs on Mon/Wed at the same times IE uses them (MATH 203, PHYS 113, CS 201, MATH 204). Their recitations and discussions fill Friday. Core options MATH 306 (sections A/B/C at its Mon/Wed times, the same in both terms) and CS 305 (Tue/Thu). MATH 204 sections A/B; its recitation group B (Fri 16:40). Sections: MATH 203-B and CS 201-B on Mon/Wed block 1. University course: HUM 201, 202 and 207 keep this year's SU times and discussion groups (Thu 10:40 A, 11:40 B, 14:40 C, 15:40 D). Red-course rule: CS 201 R and MATH 203 R now have two groups each (CS 201-2 R on Fri 14:40 in the IE plan, MATH 203-2 R on Fri 17:40 here), so no red course always meets another.",
    "grid": [
      ["", "", "", "", ""],
      ["CS 201-B / MATH 306-C", "", "CS 201-B / MATH 306-C", "", "MATH 203-1 R"],
      ["CS 201-B / MATH 306-C", "", "MATH 203-B / HUM 202 / MATH 204-B", "HUM 201-A D / HUM 202-A D / HUM 207-A D", "CS 201-1 R"],
      ["MATH 203-B / MATH 204-B", "", "MATH 203-B / HUM 202 / MATH 204-B", "HUM 201-B D / HUM 202-B D / HUM 207-B D", "CS 201-1 R"],
      ["MATH 203-A / MATH 306-A", "HUM 201", "MATH 203-A / MATH 306-A", "", "PRAYER"],
      ["MATH 203-A / MATH 306-A", "HUM 201", "PHYS 113", "", "PRAYER"],
      ["PHYS 113", "HUM 207", "PHYS 113", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "PHYS 113 L"],
      ["CS 201-A / MATH 204-A", "HUM 207", "CS 201-A / MATH 204-A", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "PHYS 113 L"],
      ["CS 201-A / MATH 204-A", "", "MATH 306-B", "CS 305", "MATH 204-B R"],
      ["MATH 306-B", "CS 305", "MATH 306-B", "CS 305", "MATH 203-2 R"],
      ["", "", "", "", ""]
    ]
  },
  "cs|3": {
    "note": "CS 204, CS 303 and EE 321 (labs) on Mon/Wed; labs fill Friday with MATH 306's recitation. EE 321 is only in SU's Fall timetable, so its hours are Fall's. Cores: MATH 306 (same time as IE Year 2 Spring), CS 305, CS 310. PROJ 201 has no fixed time. MATH 306-B on Mon/Wed block 3 (section C meets with CS 204).",
    "grid": [
      ["", "", "", "", ""],
      ["CS 204", "", "CS 204", "", "MATH 306 R"],
      ["CS 204", "", "CS 303", "", "CS 204 L"],
      ["CS 303", "", "CS 303", "", "CS 204 L"],
      ["MATH 306-A", "CS 310", "MATH 306-A", "CS 310", "PRAYER"],
      ["MATH 306-A", "CS 310", "EE 321", "", "PRAYER"],
      ["EE 321", "", "EE 321", "", "CS 303 L"],
      ["", "", "", "", "CS 303 L"],
      ["", "", "MATH 306-B", "CS 305", "EE 321 L"],
      ["MATH 306-B", "CS 305", "MATH 306-B", "CS 305", "EE 321 L"],
      ["", "", "", "", ""]
    ]
  },
  "cs|4": {
    "note": "CS 300, CS 306, CS 308 on Mon/Wed; recitations and CS 308's 3 h lab on Friday. Needs 3 cores: 5 options on Tue/Thu plus MATH 306 section B (Mon/Wed block 3; its A and C meet CS 308 and CS 300). CS 305 at the same time as for Year 2. More core electives placed here so every core course has a time and runs in both terms: CS 302, CS 307, CS 400, CS 406, CS 411, CS 432. CS 400, CS 432 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["CS 300", "CS 449 / CS 406", "CS 300", "CS 449 / CS 406", "CS 306 R"],
      ["CS 300", "CS 449 / CS 406", "CS 306", "CS 437 / CS 411", "CS 300 R"],
      ["CS 306", "CS 437 / CS 411", "CS 306", "CS 437 / CS 411", "CS 300 R"],
      ["CS 308", "CS 310 / CS 432", "CS 308", "CS 310 / CS 432", "PRAYER"],
      ["CS 308", "CS 310 / CS 432", "CS 302", "CS 445", "PRAYER"],
      ["CS 302", "CS 445", "CS 302", "CS 445", "CS 308 L"],
      ["CS 307", "CS 400", "CS 307", "CS 400", "CS 308 L"],
      ["CS 307", "CS 400", "MATH 306-B", "CS 305", "CS 308 L"],
      ["MATH 306-B", "CS 305", "MATH 306-B", "CS 305", "CS 302 R / CS 307 R"],
      ["", "", "", "", ""]
    ]
  },
  "cs|5": {
    "note": "MATH 212 (4 h) takes Mon/Wed block 1 as in Fall; CS 301 on Mon/Wed block 2. Needs 2 cores: MATH 306 (same time as Year 2), 5 on Tue/Thu, and DSA 210 (Mon/Wed block 3, same time as DSA Year 2). Sections: MATH 212 A/B/C on Mon/Wed blocks 1/3/2 (C meets with CS 301, so CS Year 3 uses A or B); MATH 306 A/B/C on blocks 2/3/1; DSA 210 A/B on blocks 3/1. SPS 303 keeps this year's SU times: sections A and B Fri 10:40–12:30, discussion groups 1 = A1–A4/B1–B3 (Fri 14:40), 2 = A5–A7/B4–B6 (15:40), 3 = A8–A10/B7–B8 (16:40).",
    "grid": [
      ["", "", "", "", ""],
      ["MATH 212-A / MATH 306-C", "", "MATH 212-A / MATH 306-C", "", "MATH 306 R"],
      ["MATH 212-A / MATH 306-C", "", "DSA 210-B / MATH 212-A", "", "SPS 303-A / SPS 303-B"],
      ["DSA 210-B", "", "DSA 210-B", "", "SPS 303-A / SPS 303-B"],
      ["MATH 212-C / MATH 306-A", "CS 404 / CS 310", "MATH 212-C / MATH 306-A", "CS 404 / CS 310", "PRAYER"],
      ["MATH 212-C / MATH 306-A", "CS 404 / CS 310", "CS 301 / MATH 212-C", "CS 460", "PRAYER"],
      ["CS 301", "CS 460", "CS 301", "CS 460", "SPS 303-1 D"],
      ["MATH 212-B", "CS 436", "MATH 212-B", "CS 436", "CS 301 R / SPS 303-2 D"],
      ["MATH 212-B", "CS 436", "DSA 210-A / MATH 212-B / MATH 306-B", "CS 305", "SPS 303-3 D"],
      ["DSA 210-A / MATH 306-B", "CS 305", "DSA 210-A / MATH 306-B", "CS 305", "DSA 210 R / MATH 212 R"],
      ["", "", "", "", ""]
    ]
  },
  "cs|6": {
    "note": "ENS 491 has no fixed lecture time; its recitation on Friday (same as IE). 1 core on Tue/Thu (kept open). Area and free electives are other departments' courses: placeholders show where they should go. More core electives placed here so every core course has a time and runs in both terms: CS 401, CS 407, CS 419.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", "ENS 491 R"],
      ["AREA A", "", "AREA B", "", "ENS 491 R"],
      ["AREA B", "", "AREA B", "", "CS 407 R"],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "FREE A", "", "PRAYER"],
      ["FREE A", "", "FREE A", "", "CS 401 L"],
      ["CS 401 / CS 419", "", "CS 401 / CS 419", "", "CS 401 L"],
      ["CS 401 / CS 419", "", "CS 407", "", "CS 401 L / CS 419 L"],
      ["CS 407", "", "CS 407", "", "CS 419 L"],
      ["", "", "", "", ""]
    ]
  },
  "cs|7": {
    "note": "ENS 492 has no fixed time. 4 free electives (placeholders) on Mon/Wed. More core electives placed here so every core course has a time and runs in both terms: CS 403, CS 405, CS 408.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", "CS 403 L"],
      ["FREE A", "", "FREE B", "", "CS 403 L"],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", "CS 405 L"],
      ["CS 403 / CS 408", "", "CS 403 / CS 408", "", "CS 405 L"],
      ["CS 403 / CS 408", "", "CS 405", "", "CS 408 L"],
      ["CS 405", "", "CS 405", "", "CS 408 L"],
      ["", "", "", "", ""]
    ]
  },
  "dsa|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "dsa|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "dsa|2": {
    "note": "MATH 212 and MATH 203 at the same times as IE; DSA 201 on Mon/Wed block 1 (2nd half), the same time in Fall and Spring. 1 core: ENS 208 (section A or B). PROJ 201 has no fixed time. Sections: MATH 212-B (A meets DSA 201, C is on block 2), MATH 203-A. University course: HUM 201, 202 and 207 keep this year's SU times (HUM 202 meets DSA 201). MATH 212 R on Fri 17:40. DSA 201 moved to Mon 09:40–11:30 + Wed 09:40 (both terms) so it no longer meets HUM 202, which DSA Year 2 students take at the same time.",
    "grid": [
      ["", "", "", "", ""],
      ["DSA 201", "ENS 208-A", "DSA 201", "ENS 208-A", "MATH 203-1 R"],
      ["DSA 201", "ENS 208-A", "HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D", ""],
      ["", "", "HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D", ""],
      ["MATH 203-A", "ENS 208-B / HUM 201", "MATH 203-A", "ENS 208-B", "PRAYER"],
      ["MATH 203-A", "ENS 208-B / HUM 201", "", "", "PRAYER"],
      ["", "HUM 207", "", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "DSA 201 R"],
      ["MATH 212-B", "HUM 207", "MATH 212-B", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "DSA 201 R"],
      ["MATH 212-B", "", "MATH 212-B", "", ""],
      ["", "", "", "", "MATH 212 R"],
      ["", "", "", "", ""]
    ]
  },
  "dsa|3": {
    "note": "DSA 210 on Mon/Wed block 3 (2nd half), recitation Fri 17:40, so CS Year 3 can take it too. MATH 306 and SPS 303 at the same times as IE/CS. 2 cores: OPIM 402, OPIM 408, ENS 311 on Tue/Thu. Sections: MATH 306 A/B/C on blocks 2/3/1, DSA 210 A/B on blocks 3/1. SPS 303 keeps this year's SU times: sections A and B Fri 10:40–12:30, discussion groups 1 = A1–A4/B1–B3 (Fri 14:40), 2 = A5–A7/B4–B6 (15:40), 3 = A8–A10/B7–B8 (16:40).",
    "grid": [
      ["", "", "", "", ""],
      ["MATH 306-C", "", "MATH 306-C", "", "MATH 306 R"],
      ["MATH 306-C", "", "DSA 210-B", "", "SPS 303-A / SPS 303-B"],
      ["DSA 210-B", "", "DSA 210-B", "", "SPS 303-A / SPS 303-B"],
      ["MATH 306-A", "OPIM 402", "MATH 306-A", "OPIM 402", "PRAYER"],
      ["MATH 306-A", "OPIM 402", "", "OPIM 408", "PRAYER"],
      ["", "OPIM 408", "", "OPIM 408", "SPS 303-1 D"],
      ["", "ENS 311", "", "ENS 311", "SPS 303-2 D"],
      ["", "ENS 311", "DSA 210-A / MATH 306-B", "", "SPS 303-3 D"],
      ["DSA 210-A / MATH 306-B", "", "DSA 210-A / MATH 306-B", "", "DSA 210 R"],
      ["", "", "", "", ""]
    ]
  },
  "dsa|4": {
    "note": "DSA 301, ECON 301, OPIM 390 on Mon/Wed. DSA 301 is only in SU's Spring timetable, so its hours are Spring's. 2 cores: CS 306 and MATH 204 section B (same times as CS/IE; A meets OPIM 390), ENS 208 (A or B), DSA 440, OPIM 410. More core electives placed here so every core course has a time and runs in both terms: CS 414, DSA 428, DSA 473, ECON 401, ECON 494, ECON 495, OPIM 407, ORG 405. CS 414, DSA 428, DSA 473, ECON 495, OPIM 407 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["", "ENS 208-A / DSA 473", "", "ENS 208-A / DSA 473", "CS 306 R"],
      ["", "ENS 208-A / DSA 473", "CS 306 / MATH 204-B", "CS 414 / ECON 401", "DSA 301 R"],
      ["CS 306 / MATH 204-B", "CS 414 / ECON 401", "CS 306 / MATH 204-B", "CS 414 / ECON 401", "DSA 301 R"],
      ["DSA 301", "ENS 208-B / ECON 494", "DSA 301", "ENS 208-B / ECON 494", "PRAYER"],
      ["DSA 301", "ENS 208-B / ECON 494", "ECON 301", "DSA 428 / ECON 495", "PRAYER"],
      ["ECON 301", "DSA 428 / ECON 495", "ECON 301", "DSA 428 / ECON 495", "ECON 301 R"],
      ["OPIM 390", "DSA 440 / OPIM 407", "OPIM 390", "DSA 440 / OPIM 407", "OPIM 390 R"],
      ["OPIM 390", "DSA 440 / OPIM 407", "", "OPIM 410 / ORG 405", "MATH 204-B R"],
      ["", "OPIM 410 / ORG 405", "", "OPIM 410 / ORG 405", ""],
      ["", "", "", "", ""]
    ]
  },
  "dsa|5": {
    "note": "CS 412 on Mon/Wed block 3 (1st half). Needs 4 cores: IE 311-A (section B meets with CS 412) and 5 on Tue/Thu (OPIM 402, OPIM 408, ENS 311 as in Year 2; MKTG 401, VA 345). More core electives placed here so every core course has a time and runs in both terms: CS 455, MKTG 414, OPIM 404.",
    "grid": [
      ["", "", "", "", ""],
      ["IE 311-A", "MKTG 401", "IE 311-A", "MKTG 401", "MKTG 414 R"],
      ["IE 311-A", "MKTG 401", "MKTG 414", "VA 345", "IE 311 R"],
      ["MKTG 414", "VA 345", "MKTG 414", "VA 345", "IE 311 R"],
      ["OPIM 404", "OPIM 402", "OPIM 404", "OPIM 402", "PRAYER"],
      ["OPIM 404", "OPIM 402", "", "OPIM 408", "PRAYER"],
      ["", "OPIM 408", "", "OPIM 408", "CS 412 R"],
      ["CS 412", "ENS 311", "CS 412", "ENS 311", "CS 412 R"],
      ["CS 412", "ENS 311", "", "CS 455", "OPIM 404 R"],
      ["", "CS 455", "", "CS 455", ""],
      ["", "", "", "", ""]
    ]
  },
  "dsa|6": {
    "note": "DSA 492 has no fixed time. 4 area electives (placeholders) on Mon/Wed. More core electives placed here so every core course has a time and runs in both terms: TS 320. TS 320 has no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "TS 320", "AREA A", "TS 320", ""],
      ["AREA A", "TS 320", "AREA B", "", ""],
      ["AREA B", "", "AREA B", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "AREA D", "", "PRAYER"],
      ["AREA D", "", "AREA D", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "dsa|7": {
    "note": "5 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", ""],
      ["FREE E", "", "FREE E", "", ""],
      ["FREE E", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "econ|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "econ|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "econ|2": {
    "note": "ECON 201 and ECON 202 keep SU's 3 lecture sections each, one Mon/Wed half-block per section; MATH 203 A/B at the shared times. ECON 202 B and C share a half-block with MATH 203, so they go with the other MATH 203 section. Recitation groups A/B/C spread over Friday. University courses: HUM 201, 202, 207 at this year's SU times. PROJ 201 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["ECON 201-A", "", "ECON 201-A", "", "MATH 203-1 R"],
      ["ECON 201-A", "", "MATH 203-B / ECON 202-C / HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D", "ECON 201-A R"],
      ["MATH 203-B / ECON 202-C", "", "MATH 203-B / ECON 202-C / HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D", "ECON 202-A R"],
      ["MATH 203-A / ECON 202-B", "HUM 201", "MATH 203-A / ECON 202-B", "", "PRAYER"],
      ["MATH 203-A / ECON 202-B", "HUM 201", "ECON 201-B", "", "PRAYER"],
      ["ECON 201-B", "HUM 207", "ECON 201-B", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "ECON 201-B R"],
      ["ECON 201-C", "HUM 207", "ECON 201-C", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "ECON 202-B R"],
      ["ECON 201-C", "", "ECON 202-A", "", "ECON 201-C R"],
      ["ECON 202-A", "", "ECON 202-A", "", "ECON 202-C R"],
      ["", "", "", "", ""]
    ]
  },
  "econ|3": {
    "note": "MATH 306 A/B/C at the shared times; ECON 204 keeps SU's 3 lecture sections. ECON 204-C shares block 1a with MATH 306-C, so its students take MATH 306 A or B. SPS 303 keeps this year's SU times. Friday holds MATH 306 R, SPS 303 and one recitation group each of ECON 204 and MATH 201. 1 core on Tue/Thu: ECON 320, ECON 360. ECON 300 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["MATH 306-C", "ECON 320", "MATH 306-C", "ECON 320", "MATH 306 R"],
      ["MATH 306-C", "ECON 320", "ECON 204-B", "ECON 360", "SPS 303-A / SPS 303-B"],
      ["ECON 204-B", "ECON 360", "ECON 204-B", "ECON 360", "SPS 303-A / SPS 303-B"],
      ["ECON 204-C / MATH 306-A", "", "ECON 204-C / MATH 306-A", "", "PRAYER"],
      ["ECON 204-C / MATH 306-A", "", "ECON 204-A", "", "PRAYER"],
      ["ECON 204-A", "", "ECON 204-A", "", "SPS 303-1 D / MATH 201-A R / ECON 204-A R"],
      ["MATH 201", "", "MATH 201", "", "SPS 303-2 D / ECON 204-C R"],
      ["MATH 201", "", "MATH 306-B", "", "SPS 303-3 D / ECON 204-B R"],
      ["MATH 306-B", "", "MATH 306-B", "", "MATH 201-B R"],
      ["", "", "", "", ""]
    ]
  },
  "econ|4": {
    "note": "ECON 301 at DSA's time. 3 cores: all three Fall cores, ECON 330 (Mon/Wed, recitation Friday) and ECON 350, ECON 430 (Tue/Thu). 1 area elective (placeholder). More core electives placed here so every core course has a time and runs in both terms: ECON 340, ECON 370. ECON 340, ECON 370 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["ECON 330", "ECON 350", "ECON 330", "ECON 350", ""],
      ["ECON 330", "ECON 350", "", "ECON 430", ""],
      ["", "ECON 430", "", "ECON 430", ""],
      ["", "AREA A", "", "AREA A", "PRAYER"],
      ["", "AREA A", "ECON 301", "ECON 340", "PRAYER"],
      ["ECON 301", "ECON 340", "ECON 301", "ECON 340", "ECON 301 R"],
      ["", "ECON 370", "", "ECON 370", "ECON 330 R"],
      ["", "ECON 370", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "econ|5": {
    "note": "5 area electives (placeholders) on Mon/Wed. More core electives placed here so every core course has a time and runs in both terms: ECON 310.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", "ECON 310 R"],
      ["AREA A", "", "AREA B", "", ""],
      ["AREA B", "", "AREA B", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "AREA D", "", "PRAYER"],
      ["AREA D", "", "AREA D", "", ""],
      ["AREA E", "", "AREA E", "", ""],
      ["AREA E", "", "ECON 310", "", ""],
      ["ECON 310", "", "ECON 310", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "econ|6": {
    "note": "5 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", ""],
      ["FREE E", "", "FREE E", "", ""],
      ["FREE E", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "econ|7": {
    "note": "5 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", ""],
      ["FREE E", "", "FREE E", "", ""],
      ["FREE E", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "ee|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "ee|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "ee|2": {
    "note": "ENS 203, ENS 201 and ENS 211 (recitations) each get a Mon/Wed half-block; MATH 203 A or B at the shared times. ENS 201 is only in SU's Spring timetable, so its hours are Spring's. 1 core: EE 311 (Mon/Wed block 3) or EE 234 (Thu 12:40–14:30, SU's 2 h course). University course: HUM 201, 202 and 207 at this year's SU times and discussion groups. Recitations fill Friday. ENS 203 R Fri 16:40 and EE 311 R 17:40 (ENS 203 R must miss MATH 212 R at 17:40 for ME Year 2).",
    "grid": [
      ["", "", "", "", ""],
      ["ENS 203", "", "ENS 203", "", "MATH 203-1 R"],
      ["ENS 203", "", "MATH 203-B / HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D", "ENS 201 R"],
      ["MATH 203-B", "", "MATH 203-B / HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D", "ENS 201 R"],
      ["MATH 203-A", "HUM 201", "MATH 203-A", "EE 234", "PRAYER"],
      ["MATH 203-A", "HUM 201", "ENS 201", "EE 234", "PRAYER"],
      ["ENS 201", "HUM 207", "ENS 201", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "ENS 211 R"],
      ["ENS 211", "HUM 207", "ENS 211", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "ENS 211 R"],
      ["ENS 211", "", "EE 311", "", "ENS 203 R"],
      ["EE 311", "", "EE 311", "", "EE 311 R"],
      ["", "", "", "", ""]
    ]
  },
  "ee|3": {
    "note": "EE 202, EE 321 (same time as CS) and MATH 204 sections A/B on Mon/Wed; EE 200 (no recitation) on Tue/Thu block 2. Recitations and labs fill Friday. 2 cores: EE 314 (Mon/Wed), EE 406, ENS 311 (Tue/Thu).",
    "grid": [
      ["", "", "", "", ""],
      ["EE 202", "EE 406", "EE 202", "EE 406", "MATH 204-A R"],
      ["EE 202", "EE 406", "MATH 204-B", "", "EE 202 R"],
      ["MATH 204-B", "", "MATH 204-B", "", "EE 202 R"],
      ["EE 314", "EE 200", "EE 314", "EE 200", "PRAYER"],
      ["EE 314", "EE 200", "EE 321", "", "PRAYER"],
      ["EE 321", "", "EE 321", "", "EE 314 R"],
      ["MATH 204-A", "ENS 311", "MATH 204-A", "ENS 311", "EE 314 R"],
      ["MATH 204-A", "ENS 311", "", "", "EE 321 L"],
      ["", "", "", "", "EE 321 L"],
      ["", "", "", "", ""]
    ]
  },
  "ee|4": {
    "note": "MATH 212 A (block 1) or B (block 3); section C meets with PHYS 113. PHYS 113 at the shared time; EE 308 (only in SU's Spring timetable, so Spring hours) on block 2. 2 cores: EE 414 (Mon/Wed), EE 409 (Tue/Thu), EE 234 (Thu). PROJ 201 has no fixed time. EE 311 is not an option here: its recitation (Fri 17:40) meets MATH 212 R. More core electives placed here so every core course has a time and runs in both terms: EE 405, EE 408, EE 415, EE 419, EE 420, EE 444. EE 405, EE 408, EE 415, EE 419, EE 420, EE 444 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["MATH 212-A", "EE 409 / EE 444", "MATH 212-A", "EE 409 / EE 444", "EE 414 R"],
      ["MATH 212-A", "EE 409 / EE 444", "MATH 212-A", "EE 405", "EE 308 L"],
      ["", "EE 405", "", "EE 405", "EE 308 L"],
      ["EE 308", "EE 419", "EE 308", "EE 234 / EE 419", "PRAYER"],
      ["EE 308", "EE 419", "PHYS 113", "EE 234 / EE 420", "PRAYER"],
      ["PHYS 113", "EE 420", "PHYS 113", "EE 420", "PHYS 113 L"],
      ["EE 414 / MATH 212-B", "EE 408", "EE 414 / MATH 212-B", "EE 408", "PHYS 113 L"],
      ["EE 414 / MATH 212-B", "EE 408", "MATH 212-B", "EE 415", ""],
      ["", "EE 415", "", "EE 415", "MATH 212 R"],
      ["", "", "", "", ""]
    ]
  },
  "ee|5": {
    "note": "Needs 4 cores: EE 410, EE 314, EE 413, EE 402 (Mon/Wed) and EE 406, ENS 311 (Tue/Thu), at the same times as Year 2. SPS 303 keeps this year's SU times and discussion groups. More core electives placed here so every core course has a time and runs in both terms: EE 401, EE 440.",
    "grid": [
      ["", "", "", "", ""],
      ["EE 401", "EE 406", "EE 401", "EE 406", "EE 410 R / EE 401 L"],
      ["EE 401", "EE 406", "EE 410", "", "SPS 303-A / SPS 303-B"],
      ["EE 410", "", "EE 410", "", "SPS 303-A / SPS 303-B"],
      ["EE 314", "", "EE 314", "", "PRAYER"],
      ["EE 314", "", "EE 440", "", "PRAYER"],
      ["EE 440", "", "EE 440", "", "SPS 303-1 D / EE 314 R"],
      ["EE 413", "ENS 311", "EE 413", "ENS 311", "SPS 303-2 D / EE 314 R"],
      ["EE 413", "ENS 311", "EE 402", "", "SPS 303-3 D / EE 402 L"],
      ["EE 402", "", "EE 402", "", "EE 413 R / EE 440 L"],
      ["", "", "", "", ""]
    ]
  },
  "ee|6": {
    "note": "ENS 491 has no fixed lecture time; its recitation on Friday (same as IE). Area and free electives are other departments' courses: placeholders show where they should go. More core electives placed here so every core course has a time and runs in both terms: EE 303, EE 307, EE 313, EE 403, EE 417, EE 423.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A / EE 417", "", "AREA A / EE 417", "", "ENS 491 R"],
      ["AREA A / EE 417", "", "AREA B / EE 423", "", "ENS 491 R"],
      ["AREA B / EE 423", "", "AREA B / EE 423", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "FREE A", "", "PRAYER"],
      ["FREE A", "", "FREE A", "", "EE 303 R / EE 313 R / EE 417 L"],
      ["EE 303 / EE 313", "FREE B", "EE 303 / EE 313", "FREE B", "EE 303 R / EE 313 R / EE 417 L"],
      ["EE 303 / EE 313", "FREE B", "EE 307 / EE 403", "", "EE 307 R / EE 403 R / EE 423 L"],
      ["EE 307 / EE 403", "", "EE 307 / EE 403", "", "EE 307 R / EE 403 R / EE 423 L"],
      ["", "", "", "", ""]
    ]
  },
  "ee|7": {
    "note": "ENS 492 has no fixed time. 3 free electives (placeholders) on Mon/Wed. More core electives placed here so every core course has a time and runs in both terms: EE 302, EE 306, EE 310, EE 312, EE 404, EE 407, EE 411, EE 412, EE 426, EE 473.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A / EE 411", "", "FREE A / EE 411", "", "EE 302 L / EE 407 L / EE 426 L"],
      ["FREE A / EE 411", "", "FREE B / EE 412", "", "EE 302 L / EE 312 R / EE 407 L / EE 426 L"],
      ["FREE B / EE 412", "", "FREE B / EE 412", "", "EE 312 R / EE 407 L"],
      ["FREE C / EE 426", "", "FREE C / EE 426", "", "PRAYER"],
      ["FREE C / EE 426", "", "EE 302 / EE 312 / EE 473", "", "PRAYER"],
      ["EE 302 / EE 312 / EE 473", "", "EE 302 / EE 312 / EE 473", "", "EE 306 R / EE 411 L / EE 473 L"],
      ["EE 306 / EE 404", "", "EE 306 / EE 404", "", "EE 306 R / EE 310 L / EE 411 L / EE 473 L"],
      ["EE 306 / EE 404", "", "EE 310 / EE 407", "", "EE 310 L / EE 404 L / EE 412 L"],
      ["EE 310 / EE 407", "", "EE 310 / EE 407", "", "EE 310 L / EE 404 L / EE 412 L"],
      ["", "", "", "", ""]
    ]
  },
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
    "note": "MATH 212 (4 h) takes a whole Mon/Wed block; 11:40 left free for lunch. Core options CS 201 and MATH 204 (block 3) never clash with required courses. CS 201 sits in block 3 so it does not meet with PHYS 113 (CS Year 2 Fall needs both); DSA 210 is left out of Fall for that reason. ENS 208 sections A and B on Tue/Thu blocks 1 and 2. PROJ 201 has no fixed time. Sections: MATH 212 A/B/C take Mon/Wed blocks 1/3/2 (SU's 4th section D has no Mon/Wed block left), MATH 203-B is on block 1. Pick one section of each that fits. University course: HUM 201, 202 and 207 keep this year's SU times and discussion groups (Thu 10:40 A, 11:40 B, 14:40 C, 15:40 D). MATH 212 R on Fri 17:40 (not 14:40) so it does not meet PHYS 113 L (EE Year 3 takes both). CS 201-2 R (second recitation group) on Fri 14:40–16:30, so CS 201 has a recitation that misses SPS 303's lecture.",
    "grid": [
      ["", "", "", "", ""],
      ["CS 201-B / MATH 212-A", "ENS 208-A", "CS 201-B / MATH 212-A", "ENS 208-A", "MATH 203-1 R / MATH 204-A R"],
      ["CS 201-B / MATH 212-A", "ENS 208-A", "MATH 203-B / HUM 202 / MATH 204-B / MATH 212-A", "HUM 201-A D / HUM 202-A D / HUM 207-A D", "CS 201-1 R"],
      ["MATH 203-B / MATH 204-B", "", "MATH 203-B / HUM 202 / MATH 204-B", "HUM 201-B D / HUM 202-B D / HUM 207-B D", "CS 201-1 R"],
      ["MATH 203-A / MATH 212-C", "ENS 208-B / HUM 201", "MATH 203-A / MATH 212-C", "ENS 208-B", "PRAYER"],
      ["MATH 203-A / MATH 212-C", "ENS 208-B / HUM 201", "MATH 212-C", "", "PRAYER"],
      ["", "HUM 207", "", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "CS 201-2 R"],
      ["CS 201-A / MATH 204-A / MATH 212-B", "HUM 207", "CS 201-A / MATH 204-A / MATH 212-B", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "CS 201-2 R"],
      ["CS 201-A / MATH 204-A / MATH 212-B", "", "MATH 212-B", "", "MATH 204-B R"],
      ["", "", "", "", "MATH 212 R"],
      ["", "", "", "", ""]
    ]
  },
  "ie|3": {
    "note": "IE 311 sections A (block 1) and B (block 3). 4 required courses with recitations/labs on Mon/Wed blocks 1-2; their recitations fill Friday (7 h). Cores without recitation on Tue/Thu, at the same hours as in Fall where the course runs both terms (IE 304, IE 401, IE 404, IE 405). Pick any 2. MATH 306 sections: A block 2, B block 3, C block 1 (C needs IE 311-B). DSA 201 moved to Mon 09:40–11:30 + Wed 09:40 (both terms) so it no longer meets HUM 202, which DSA Year 2 students take at the same time.",
    "grid": [
      ["", "", "", "", ""],
      ["IE 311-A / MATH 306-C / DSA 201", "IE 304", "IE 311-A / MATH 306-C / DSA 201", "IE 304", "MATH 306 R"],
      ["IE 311-A / MATH 306-C / DSA 201", "IE 304", "", "IE 401", "IE 311 R"],
      ["", "IE 401", "", "IE 401", "IE 311 R"],
      ["MATH 306-A", "IE 404", "MATH 306-A", "IE 404", "PRAYER"],
      ["MATH 306-A", "IE 404", "ENS 209", "IE 405", "PRAYER"],
      ["ENS 209", "IE 405", "ENS 209", "IE 405", "DSA 201 R"],
      ["IE 311-B", "ENS 311", "IE 311-B", "ENS 311", "DSA 201 R"],
      ["IE 311-B", "ENS 311", "MATH 306-B", "IE 454", "ENS 209 L"],
      ["MATH 306-B", "IE 454", "MATH 306-B", "IE 454", "ENS 209 L"],
      ["", "", "", "", ""]
    ]
  },
  "ie|4": {
    "note": "SU's lecture sections each get their own half-block: IE 312-A and IE 305-A (Mon/Wed block 1), IE 305-B (block 2), IE 312-B and IE 305-C (block 3), so any IE 312 section fits any IE 305 section. PHYS 113 keeps its shared spot. IE 303 (no recitation) on Tue/Thu block 3. Recitations: all groups of a course at one Friday hour, any lecture section. More core electives placed here so every core course has a time and runs in both terms: ENRG 420, IE 403, IE 409, IE 411, IE 413, IE 414. IE 411, IE 414 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["IE 312-A", "IE 304 / IE 403", "IE 312-A", "IE 304 / IE 403", "IE 312 R"],
      ["IE 312-A", "IE 304 / IE 403", "IE 305-A", "IE 401 / IE 409", "IE 305 R"],
      ["IE 305-A", "IE 401 / IE 409", "IE 305-A", "IE 401 / IE 409", "IE 305 R"],
      ["IE 305-B", "IE 404 / IE 411", "IE 305-B", "IE 404 / IE 411", "PRAYER"],
      ["IE 305-B", "IE 404 / IE 411", "PHYS 113", "IE 405 / IE 413", "PRAYER"],
      ["PHYS 113", "IE 405 / IE 413", "PHYS 113", "IE 405 / IE 413", "PHYS 113 L"],
      ["IE 312-B", "IE 303", "IE 312-B", "IE 303", "PHYS 113 L"],
      ["IE 312-B", "IE 303", "IE 305-C", "ENRG 420 / IE 414", ""],
      ["IE 305-C", "ENRG 420 / IE 414", "IE 305-C", "ENRG 420 / IE 414", ""],
      ["", "", "", "", ""]
    ]
  },
  "ie|5": {
    "note": "IE 313 and core IE 309 (both with recitation) on Mon/Wed block 3. Other cores on Tue/Thu, same hours as in Year 2 Spring.  Needs 4 cores: 7 options, none clash. SPS 303 keeps this year's SU times: sections A and B Fri 10:40–12:30, discussion groups 1 = A1–A4/B1–B3 (Fri 14:40), 2 = A5–A7/B4–B6 (15:40), 3 = A8–A10/B7–B8 (16:40).",
    "grid": [
      ["", "", "", "", ""],
      ["", "IE 304", "", "IE 304", "IE 313 R"],
      ["", "IE 304", "", "IE 401", "SPS 303-A / SPS 303-B"],
      ["", "IE 401", "", "IE 401", "SPS 303-A / SPS 303-B"],
      ["", "IE 404", "", "IE 404", "PRAYER"],
      ["", "IE 404", "", "IE 405", "PRAYER"],
      ["", "IE 405", "", "IE 405", "SPS 303-1 D"],
      ["IE 313", "ENS 311", "IE 313", "ENS 311", "IE 309 R / SPS 303-2 D"],
      ["IE 313", "ENS 311", "IE 309", "IE 454", "IE 309 R / SPS 303-3 D"],
      ["IE 309", "IE 454", "IE 309", "IE 454", ""],
      ["", "", "", "", ""]
    ]
  },
  "ie|6": {
    "note": "ENS 491 has no fixed lecture time; its recitation on Friday. Area and free electives are other departments' courses: the placeholders show where they should go. Tue/Thu blocks 1-2 stay open for IE cores. More core electives placed here so every core course has a time and runs in both terms: IE 402, IE 416, IE 430, IE 432, IE 435, IE 436, IE 451. IE 432, IE 435, IE 436 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "IE 430", "AREA A", "IE 430", "ENS 491 R"],
      ["AREA A", "IE 430", "AREA B", "IE 432", "ENS 491 R"],
      ["AREA B", "IE 432", "AREA B", "IE 432", ""],
      ["AREA C", "IE 435", "AREA C", "IE 435", "PRAYER"],
      ["AREA C", "IE 435", "FREE A", "IE 436", "PRAYER"],
      ["FREE A", "IE 436", "FREE A", "IE 436", "IE 402 L"],
      ["IE 402", "FREE B", "IE 402", "FREE B", "IE 402 L"],
      ["IE 402", "FREE B", "IE 416", "IE 451", "IE 416 L"],
      ["IE 416", "IE 451", "IE 416", "IE 451", "IE 416 L"],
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
  },
  "mat|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "mat|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "mat|2": {
    "note": "ENS 202, ENS 205, MAT 204 and CHEM 212 each get a Mon/Wed half-block. Their recitations and lab need 8 Friday hours but Friday has 7, so CHEM 212's lab is on Thursday 16:40–18:30. MAT 204 is only in SU's Spring timetable, so its hours are Spring's. 1 core on Tue/Thu: MAT 305, PHYS 411 (same times as Year 3; MAT 401 would meet the CHEM 212 lab). University course: HUM 201, 202, 207 at this year's SU times. Labs only on Friday: CHEM 212 L moved to Fri 10:40–12:30 and ENS 202 R to SU's own Fri 08:40–10:30.",
    "grid": [
      ["", "", "", "", "ENS 202 R"],
      ["ENS 202", "MAT 305", "ENS 202", "MAT 305", "ENS 202 R"],
      ["ENS 202", "MAT 305", "HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D / PHYS 411", "CHEM 212 L"],
      ["", "PHYS 411", "HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D / PHYS 411", "CHEM 212 L"],
      ["ENS 205", "HUM 201", "ENS 205", "", "PRAYER"],
      ["ENS 205", "HUM 201", "", "", "PRAYER"],
      ["", "HUM 207", "", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "ENS 205 R"],
      ["MAT 204", "HUM 207", "MAT 204", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "ENS 205 R"],
      ["MAT 204", "", "CHEM 212", "", "MAT 204 R"],
      ["CHEM 212", "", "CHEM 212", "", "MAT 204 R"],
      ["", "", "", "", ""]
    ]
  },
  "mat|3": {
    "note": "MAT 312 (4 h lab on Friday afternoon) on Mon/Wed; MAT 306 and MAT 314 (no recitations) on Tue/Thu. MAT 312 and MAT 314 are only in SU's Fall timetable, so their hours are Fall's. 2 cores: MAT 206, MAT 309 (Mon/Wed) or MAT 402, MAT 408, MAT 416 (Tue/Thu). PROJ 201 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["MAT 312", "MAT 306", "MAT 312", "MAT 306", "MAT 309 R"],
      ["MAT 312", "MAT 306", "", "MAT 402", "MAT 206 R"],
      ["", "MAT 402", "", "MAT 402", "MAT 206 R"],
      ["MAT 206", "MAT 314", "MAT 206", "MAT 314", "PRAYER"],
      ["MAT 206", "MAT 314", "", "MAT 408", "PRAYER"],
      ["", "MAT 408", "", "MAT 408", "MAT 312 L"],
      ["MAT 309", "MAT 416", "MAT 309", "MAT 416", "MAT 312 L"],
      ["MAT 309", "MAT 416", "", "", "MAT 312 L"],
      ["", "", "", "", "MAT 312 L"],
      ["", "", "", "", ""]
    ]
  },
  "mat|4": {
    "note": "MATH 212 A (block 1) or B (block 3); section C meets PHYS 113. PHYS 113 at the shared time. NS 218 (only in SU's Spring timetable, so Spring hours) on Tue/Thu. 3 cores: MAT 307 (Mon/Wed) or MAT 305, MAT 401 (same times as Year 2), PHYS 411 (Tue/Thu). More core electives placed here so every core course has a time and runs in both terms: CHEM 405, MAT 404, PHYS 302, PHYS 303, PHYS 401. PHYS 303 has no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["MATH 212-A", "MAT 305", "MATH 212-A", "MAT 305", "PHYS 302 R"],
      ["MATH 212-A", "MAT 305", "MATH 212-A / PHYS 303", "PHYS 411 / PHYS 401", "MAT 307 R"],
      ["PHYS 303", "PHYS 411 / PHYS 401", "PHYS 303", "PHYS 411 / PHYS 401", "MAT 307 R"],
      ["MAT 307 / PHYS 302", "NS 218", "MAT 307 / PHYS 302", "NS 218", "PRAYER"],
      ["MAT 307 / PHYS 302", "NS 218", "PHYS 113", "CHEM 405", "PRAYER"],
      ["PHYS 113", "CHEM 405", "PHYS 113", "CHEM 405", "PHYS 113 L"],
      ["MATH 212-B", "MAT 404", "MATH 212-B", "MAT 404", "PHYS 113 L"],
      ["MATH 212-B", "MAT 404", "MATH 212-B", "MAT 401", ""],
      ["", "MAT 401", "", "MAT 401", "MATH 212 R"],
      ["", "", "", "", ""]
    ]
  },
  "mat|5": {
    "note": "SPS 303 keeps this year's SU times and discussion groups. 5 cores from 7: MAT 308, MAT 309 (Mon/Wed) and MAT 406, MAT 402, MAT 408, MAT 416, MAT 424 (Tue/Thu), at the same times as Year 2. MAT 206 is not an option here: its recitation meets SPS 303. More core electives placed here so every core course has a time and runs in both terms: ENS 410, MAT 302.",
    "grid": [
      ["", "", "", "", ""],
      ["ENS 410", "MAT 406", "ENS 410", "MAT 406", "MAT 309 R / MAT 302 L"],
      ["ENS 410", "MAT 406", "MAT 308", "MAT 402", "SPS 303-A / SPS 303-B"],
      ["MAT 308", "MAT 402", "MAT 308", "MAT 402", "SPS 303-A / SPS 303-B"],
      ["MAT 302", "", "MAT 302", "", "PRAYER"],
      ["MAT 302", "", "", "MAT 408", "PRAYER"],
      ["", "MAT 408", "", "MAT 408", "SPS 303-1 D"],
      ["MAT 309", "MAT 416", "MAT 309", "MAT 416", "SPS 303-2 D"],
      ["MAT 309", "MAT 416", "", "MAT 424", "SPS 303-3 D"],
      ["", "MAT 424", "", "MAT 424", "ENS 410 R"],
      ["", "", "", "", ""]
    ]
  },
  "mat|6": {
    "note": "ENS 491 has no fixed lecture time; its recitation on Friday (same as IE). Area and free electives are other departments' courses: placeholders show where they should go. More core electives placed here so every core course has a time and runs in both terms: MAT 405.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", "ENS 491 R"],
      ["AREA A", "", "AREA B", "", "ENS 491 R"],
      ["AREA B", "", "AREA B", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "FREE A", "", "PRAYER"],
      ["FREE A", "", "FREE A", "", "MAT 405 L"],
      ["FREE B", "", "FREE B", "", "MAT 405 L"],
      ["FREE B", "", "MAT 405", "", ""],
      ["MAT 405", "", "MAT 405", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "mat|7": {
    "note": "ENS 492 has no fixed time. 3 free electives (placeholders) on Mon/Wed. More core electives placed here so every core course has a time and runs in both terms: CHEM 202.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", "CHEM 202 L"],
      ["FREE A", "", "FREE B", "", "CHEM 202 L"],
      ["FREE B", "", "FREE B", "", "CHEM 202 L"],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "CHEM 202", "", "PRAYER"],
      ["CHEM 202", "", "CHEM 202", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "me|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "me|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "me|2": {
    "note": "ENS 203 (EE's time) and CS 201-A leave MATH 212-C as the only section that fits; ENS 204 on Mon/Wed block 3. 1 core on Tue/Thu: ME 405, ME 435, ME 408. University course: HUM 201, 202, 207 at this year's SU times. Recitations fill Friday.",
    "grid": [
      ["", "", "", "", ""],
      ["ENS 203", "ME 405", "ENS 203", "ME 405", ""],
      ["ENS 203", "ME 405", "HUM 202", "ME 435 / HUM 201-A D / HUM 202-A D / HUM 207-A D", "CS 201-1 R"],
      ["", "ME 435", "HUM 202", "ME 435 / HUM 201-B D / HUM 202-B D / HUM 207-B D", "CS 201-1 R"],
      ["MATH 212-C", "ME 408 / HUM 201", "MATH 212-C", "ME 408", "PRAYER"],
      ["MATH 212-C", "ME 408 / HUM 201", "MATH 212-C", "", "PRAYER"],
      ["", "HUM 207", "", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "ENS 204 R"],
      ["CS 201-A", "HUM 207", "CS 201-A", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "ENS 204 R"],
      ["CS 201-A", "", "ENS 204", "", "ENS 203 R"],
      ["ENS 204", "", "ENS 204", "", "MATH 212 R"],
      ["", "", "", "", ""]
    ]
  },
  "me|3": {
    "note": "ENS 206, ENS 214, ME 301 on Mon/Wed; ENS 311 at its shared Tue/Thu time. ME 301 is only in SU's Fall timetable, so its hours are Fall's. 2 cores: ME 309 (Mon/Wed), ME 402, ME 441, EE 200 (Tue/Thu, EE's time). PROJ 201 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["ENS 206", "ME 402", "ENS 206", "ME 402", "ME 301 R"],
      ["ENS 206", "ME 402", "ME 309", "ME 441", "ENS 206 R"],
      ["ME 309", "ME 441", "ME 309", "ME 441", "ENS 206 R"],
      ["ENS 214", "EE 200", "ENS 214", "EE 200", "PRAYER"],
      ["ENS 214", "EE 200", "", "", "PRAYER"],
      ["", "", "", "", "ENS 214 R"],
      ["ME 301", "ENS 311", "ME 301", "ENS 311", "ENS 214 R"],
      ["ME 301", "ENS 311", "", "", "ME 309 R"],
      ["", "", "", "", "ME 309 R"],
      ["", "", "", "", ""]
    ]
  },
  "me|4": {
    "note": "ME 303, ME 305 and PHYS 113 (shared time) on Mon/Wed. Friday cannot hold everything: SPS 303 (SU's times) and PHYS 113's lab take it, so ME 305's lab is on Tuesday afternoon and ME 303's lab on Thursday afternoon (labs may go on any day; SU runs ME labs on Mon/Thu too). ME 305's recitation is on Friday 17:40–19:30, the only Friday time left. ME 305 is only in SU's Spring timetable, so its hours are Spring's. 2 cores on Tue/Thu: ME 405, ME 435, ME 408. More core electives placed here so every core course has a time and runs in both terms: ME 312, ME 409. ME 312, ME 409 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["ME 303", "ME 405 / ME 312", "ME 303", "ME 405 / ME 312", ""],
      ["ME 303", "ME 405 / ME 312", "ME 305", "ME 435 / ME 409", "SPS 303-A / SPS 303-B"],
      ["ME 305", "ME 435 / ME 409", "ME 305", "ME 435 / ME 409", "SPS 303-A / SPS 303-B"],
      ["", "ME 408", "", "ME 408", "PRAYER"],
      ["", "ME 408", "PHYS 113", "", "PRAYER"],
      ["PHYS 113", "ME 305 L", "PHYS 113", "", "SPS 303-1 D / PHYS 113 L"],
      ["", "ME 305 L", "", "ME 303 L", "SPS 303-2 D / PHYS 113 L"],
      ["", "", "", "ME 303 L", "SPS 303-3 D"],
      ["", "", "", "", "ME 305 R"],
      ["", "", "", "", "ME 305 R"]
    ]
  },
  "me|5": {
    "note": "CS 404 and CS 412 at their shared times; ME 403 on Mon/Wed block 1 with recitation and lab on Friday. 2 cores on Tue/Thu: ME 402, ME 441 (same as Year 2), ME 437. More core electives placed here so every core course has a time and runs in both terms: ME 412.",
    "grid": [
      ["", "", "", "", ""],
      ["ME 403", "ME 402", "ME 403", "ME 402", "ME 412 L"],
      ["ME 403", "ME 402", "ME 412", "ME 441", "ME 403 R"],
      ["ME 412", "ME 441", "ME 412", "ME 441", "ME 403 R"],
      ["", "CS 404", "", "CS 404", "PRAYER"],
      ["", "CS 404", "", "", "PRAYER"],
      ["", "", "", "", "CS 412 R"],
      ["CS 412", "", "CS 412", "", "CS 412 R"],
      ["CS 412", "", "", "ME 437", "ME 403 L"],
      ["", "ME 437", "", "ME 437", "ME 403 L"],
      ["", "", "", "", ""]
    ]
  },
  "me|6": {
    "note": "ENS 491 has no fixed lecture time; its recitation on Friday (same as IE). ME 425 on Mon/Wed with its lab on Friday. Area and free electives are other departments' courses: placeholders show where they should go. More core electives placed here so every core course has a time and runs in both terms: ENS 207, ME 415.",
    "grid": [
      ["", "", "", "", ""],
      ["ME 425", "", "ME 425", "", "ENS 491 R"],
      ["ME 425", "", "AREA A", "", "ENS 491 R"],
      ["AREA A", "", "AREA A", "", ""],
      ["AREA B", "", "AREA B", "", "PRAYER"],
      ["AREA B", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "AREA C", "", "ME 425 L"],
      ["FREE A", "", "FREE A", "", "ME 425 L"],
      ["FREE A", "", "ENS 207 / ME 415", "", "ENS 207 R / ME 415 R"],
      ["ENS 207 / ME 415", "", "ENS 207 / ME 415", "", "ENS 207 R / ME 415 R"],
      ["", "", "", "", ""]
    ]
  },
  "me|7": {
    "note": "ENS 492 has no fixed time. 4 free electives (placeholders) on Mon/Wed. More core electives placed here so every core course has a time and runs in both terms: ME 302, ME 304, ME 307, ME 308, ME 420.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A / ME 420", "", "FREE A / ME 420", "", "ME 302 L / ME 420 R"],
      ["FREE A / ME 420", "", "FREE B", "", "ME 302 L / ME 307 R / ME 420 R"],
      ["FREE B", "", "FREE B", "", "ME 307 R"],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", "ME 302 R / ME 308 L"],
      ["ME 302 / ME 307", "", "ME 302 / ME 307", "", "ME 302 R / ME 308 L"],
      ["ME 302 / ME 307", "", "ME 304 / ME 308", "", "ME 304 L / ME 308 L"],
      ["ME 304 / ME 308", "", "ME 304 / ME 308", "", "ME 304 L"],
      ["", "", "", "", ""]
    ]
  },
  "mgmt|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "mgmt|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "mgmt|2": {
    "note": "MGMT 201 on Mon/Wed; ECON 202 A/B/C at ECON's times; ECON 204 keeps SU's 3 Fall sections (ECON 204-C shares block 1b with ECON 202-C, so they don't go together). Recitations and groups fill Friday. University courses: HUM 201, 202, 207 at this year's SU times. PROJ 201 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["MGMT 201", "", "MGMT 201", "", "MGMT 201 R"],
      ["MGMT 201", "", "ECON 202-C / HUM 202 / ECON 204-B", "HUM 201-A D / HUM 202-A D / HUM 207-A D", ""],
      ["ECON 202-C / ECON 204-B", "", "ECON 202-C / HUM 202 / ECON 204-B", "HUM 201-B D / HUM 202-B D / HUM 207-B D", "ECON 202-A R"],
      ["ECON 202-B / ECON 204-C", "HUM 201", "ECON 202-B / ECON 204-C", "", "PRAYER"],
      ["ECON 202-B / ECON 204-C", "HUM 201", "ECON 204-A", "", "PRAYER"],
      ["ECON 204-A", "HUM 207", "ECON 204-A", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "ECON 204-A R"],
      ["", "HUM 207", "", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "ECON 202-B R / ECON 204-C R"],
      ["", "", "ECON 202-A", "", "ECON 204-B R"],
      ["ECON 202-A", "", "ECON 202-A", "", "ECON 202-C R"],
      ["", "", "", "", ""]
    ]
  },
  "mgmt|3": {
    "note": "MGMT 203 keeps SU's 2 sections on Mon/Wed (recitation groups on Friday); ENG 300 keeps its 3 sections on Tue/Thu. SPS 303 keeps this year's SU times. 3 cores: ACC 301, FIN 401 (Mon/Wed) or MGMT 401, MGMT 403, MKTG 402, ORG 302 (Tue/Thu).",
    "grid": [
      ["", "", "", "", ""],
      ["MGMT 203-A", "ENG 300-A / MGMT 403", "MGMT 203-A", "ENG 300-A / MGMT 403", "MGMT 203-A R"],
      ["MGMT 203-A", "ENG 300-A / MGMT 403", "ACC 301", "MGMT 401 / ORG 302", "SPS 303-A / SPS 303-B"],
      ["ACC 301", "MGMT 401 / ORG 302", "ACC 301", "MGMT 401 / ORG 302", "SPS 303-A / SPS 303-B"],
      ["MGMT 203-B", "ENG 300-B", "MGMT 203-B", "ENG 300-B", "PRAYER"],
      ["MGMT 203-B", "ENG 300-B", "", "", "PRAYER"],
      ["", "", "", "", "SPS 303-1 D"],
      ["", "ENG 300-C / MKTG 402", "", "ENG 300-C / MKTG 402", "SPS 303-2 D"],
      ["", "ENG 300-C / MKTG 402", "FIN 401", "", "SPS 303-3 D"],
      ["FIN 401", "", "FIN 401", "", "MGMT 203-B R"],
      ["", "", "", "", ""]
    ]
  },
  "mgmt|4": {
    "note": "3 cores: FIN 301, OPIM 301, OPIM 302 (Mon/Wed, recitations Friday) or MGMT 403, ORG 302 (PSY's time), MGMT 402, MKTG 402 (Tue/Thu). 2 area electives (placeholders). More core electives placed here so every core course has a time and runs in both terms: ACC 201, MKTG 301, ORG 301.",
    "grid": [
      ["", "", "", "", ""],
      ["FIN 301", "MGMT 403 / ORG 301", "FIN 301", "MGMT 403 / ORG 301", "FIN 301 R"],
      ["FIN 301", "MGMT 403 / ORG 301", "OPIM 301", "ORG 302", "OPIM 301 R"],
      ["OPIM 301", "ORG 302", "OPIM 301", "ORG 302", "OPIM 302 R"],
      ["OPIM 302", "MGMT 402", "OPIM 302", "MGMT 402", "PRAYER"],
      ["OPIM 302", "MGMT 402", "AREA A", "ACC 201", "PRAYER"],
      ["AREA A", "ACC 201", "AREA A", "ACC 201", ""],
      ["AREA B", "MKTG 402", "AREA B", "MKTG 402", ""],
      ["AREA B", "MKTG 402", "", "MKTG 301", ""],
      ["", "MKTG 301", "", "MKTG 301", ""],
      ["", "", "", "", ""]
    ]
  },
  "mgmt|5": {
    "note": "5 area electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", ""],
      ["AREA A", "", "AREA B", "", ""],
      ["AREA B", "", "AREA B", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "AREA D", "", "PRAYER"],
      ["AREA D", "", "AREA D", "", ""],
      ["AREA E", "", "AREA E", "", ""],
      ["AREA E", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "mgmt|6": {
    "note": "1 area and 4 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", ""],
      ["AREA A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE B", "", "FREE B", "", "PRAYER"],
      ["FREE B", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE C", "", ""],
      ["FREE D", "", "FREE D", "", ""],
      ["FREE D", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "mgmt|7": {
    "note": "5 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", ""],
      ["FREE E", "", "FREE E", "", ""],
      ["FREE E", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "psir|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "psir|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "psir|2": {
    "note": "ECON 202 A/B/C at ECON's times; IR 201 (discussion) on Mon/Wed; POLS 250 (no discussion) on Tue/Thu. POLS 250 is only in SU's Spring timetable, so its hours are Spring's. University courses: HUM 201, 202, 207 at this year's SU times. PROJ 201 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["IR 201", "POLS 250", "IR 201", "POLS 250", ""],
      ["IR 201", "POLS 250", "ECON 202-C / HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D", ""],
      ["ECON 202-C", "", "ECON 202-C / HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D", "ECON 202-A R"],
      ["ECON 202-B", "HUM 201", "ECON 202-B", "", "PRAYER"],
      ["ECON 202-B", "HUM 201", "", "", "PRAYER"],
      ["", "HUM 207", "", "HUM 201-C D / HUM 202-C D / HUM 207-C D", "IR 201 D"],
      ["", "HUM 207", "", "HUM 201-D D / HUM 202-D D / HUM 207-D D", "ECON 202-B R"],
      ["", "", "ECON 202-A", "", ""],
      ["ECON 202-A", "", "ECON 202-A", "", "ECON 202-C R"],
      ["", "", "", "", ""]
    ]
  },
  "psir|3": {
    "note": "PSIR 311 (discussion) on Mon/Wed; POLS 352 and POLS 301 (no discussion) on Tue/Thu. PSIR 311 and POLS 352 are only in SU's Fall timetable, so their hours are Fall's; POLS 301 has no time in SU's data, so it gets a 3 h half-block. SPS 303 keeps this year's SU times. 1 core on Tue/Thu: LAW 312, POLS 483, POLS 493. PSIR 300 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["PSIR 311", "POLS 352", "PSIR 311", "POLS 352", "PSIR 311 D"],
      ["PSIR 311", "POLS 352", "", "LAW 312", "SPS 303-A / SPS 303-B"],
      ["", "LAW 312", "", "LAW 312", "SPS 303-A / SPS 303-B"],
      ["", "POLS 301", "", "POLS 301", "PRAYER"],
      ["", "POLS 301", "", "POLS 483", "PRAYER"],
      ["", "POLS 483", "", "POLS 483", "SPS 303-1 D"],
      ["", "POLS 493", "", "POLS 493", "SPS 303-2 D"],
      ["", "POLS 493", "", "", "SPS 303-3 D"],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "psir|4": {
    "note": "3 cores from list 1 and 2 from list 2, but SU offers only 2 of each in Fall: SOC 201 (Mon/Wed, discussion Friday), POLS 455 (list 1) and IR 405, IR 489 (list 2) on Tue/Thu. IR 405 is a 3 h Friday afternoon class at SU; here it moves to Tue/Thu. More core electives placed here so every core course has a time and runs in both terms: CONF 400, IR 301, IR 394, LAW 311, POLS 251, POLS 353, POLS 404, POLS 492. CONF 400, IR 301, IR 394, LAW 311, POLS 251, POLS 353, POLS 404, POLS 492 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["SOC 201", "POLS 455 / LAW 311", "SOC 201", "POLS 455 / LAW 311", ""],
      ["SOC 201", "POLS 455 / LAW 311", "", "IR 405 / POLS 251", "SOC 201 D"],
      ["", "IR 405 / POLS 251", "", "IR 405 / POLS 251", ""],
      ["", "IR 489 / POLS 353", "", "IR 489 / POLS 353", "PRAYER"],
      ["", "IR 489 / POLS 353", "", "CONF 400 / POLS 404", "PRAYER"],
      ["", "CONF 400 / POLS 404", "", "CONF 400 / POLS 404", ""],
      ["", "IR 301 / POLS 492", "", "IR 301 / POLS 492", ""],
      ["", "IR 301 / POLS 492", "", "IR 394", ""],
      ["", "IR 394", "", "IR 394", ""],
      ["", "", "", "", ""]
    ]
  },
  "psir|5": {
    "note": "POLS 473 (a 3 h Friday afternoon class at SU) and PSIR 401 (no time in SU's data) on Tue/Thu. 2 cores from list 2: IR 342, IR 391 (Tue/Thu). 1 area elective (placeholder).",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "POLS 473", "AREA A", "POLS 473", ""],
      ["AREA A", "POLS 473", "", "IR 342", ""],
      ["", "IR 342", "", "IR 342", ""],
      ["", "PSIR 401", "", "PSIR 401", "PRAYER"],
      ["", "PSIR 401", "", "IR 391", "PRAYER"],
      ["", "IR 391", "", "IR 391", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "psir|6": {
    "note": "4 area and 1 free elective (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", ""],
      ["AREA A", "", "AREA B", "", ""],
      ["AREA B", "", "AREA B", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "AREA D", "", "PRAYER"],
      ["AREA D", "", "AREA D", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "psir|7": {
    "note": "5 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", ""],
      ["FREE E", "", "FREE E", "", ""],
      ["FREE E", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "psy|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "psy|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "psy|2": {
    "note": "PSY 202 on Mon/Wed with its 3 lab groups on Friday morning (SU's times); PSY 201 (no lab; a 3 h Friday class at SU) on Tue/Thu. 1 core on Tue/Thu: ORG 302, PSY 311, PSY 360, PSY 315, PSY 314. University courses: HUM 201, 202, 207 at this year's SU times. PROJ 201 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["PSY 202", "PSY 201", "PSY 202", "PSY 201", "PSY 202-A L"],
      ["PSY 202", "PSY 201", "HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D / ORG 302", "PSY 202-B L"],
      ["", "ORG 302", "HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D / ORG 302", "PSY 202-C L"],
      ["", "PSY 311 / HUM 201", "", "PSY 311", "PRAYER"],
      ["", "PSY 311 / HUM 201", "", "PSY 360", "PRAYER"],
      ["", "PSY 360 / HUM 207", "", "PSY 360 / HUM 201-C D / HUM 202-C D / HUM 207-C D", ""],
      ["", "PSY 315 / HUM 207", "", "PSY 315 / HUM 201-D D / HUM 202-D D / HUM 207-D D", ""],
      ["", "PSY 315", "", "PSY 314", ""],
      ["", "PSY 314", "", "PSY 314", ""],
      ["", "", "", "", ""]
    ]
  },
  "psy|3": {
    "note": "PHIL 300, PSY 320, PSY 340 (no labs) on Tue/Thu, PSY 310 on Mon/Wed (Tue/Thu block 1b is ORG 302 in both terms). PHIL 300 is only in SU's Fall timetable, so its hours are Fall's. 1 core: PSY 304 (labs on Friday), PSY 305, PSY 312, PSY 452 (Mon/Wed) or ORG 302, PSY 303, PSY 366 (Tue/Thu). PSY 300 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["PSY 304", "PHIL 300", "PSY 304", "PHIL 300", ""],
      ["PSY 304", "PHIL 300", "PSY 310", "ORG 302", ""],
      ["PSY 310", "ORG 302", "PSY 310", "ORG 302", ""],
      ["PSY 305", "PSY 320", "PSY 305", "PSY 320", "PRAYER"],
      ["PSY 305", "PSY 320", "PSY 312", "PSY 340", "PRAYER"],
      ["PSY 312", "PSY 340", "PSY 312", "PSY 340", "PSY 304-A L"],
      ["", "PSY 303", "", "PSY 303", "PSY 304-B L"],
      ["", "PSY 303", "PSY 452", "PSY 366", "PSY 304-C L"],
      ["PSY 452", "PSY 366", "PSY 452", "PSY 366", ""],
      ["", "", "", "", ""]
    ]
  },
  "psy|4": {
    "note": "PSY 350 on Mon/Wed. SPS 303 keeps this year's SU times and discussion groups. 3 cores from 5 on Tue/Thu, at the same times as Year 2: ORG 302, PSY 311, PSY 360, PSY 315, PSY 314. More core electives placed here so every core course has a time and runs in both terms: PSY 203, PSY 306, PSY 316, PSY 341, PSY 361, PSY 364, PSY 443. PSY 203, PSY 306, PSY 316, PSY 341, PSY 361, PSY 364, PSY 443 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["", "PSY 203 / PSY 306", "", "PSY 203 / PSY 306", ""],
      ["", "PSY 203 / PSY 306", "", "ORG 302 / PSY 316", "SPS 303-A / SPS 303-B"],
      ["", "ORG 302 / PSY 316", "", "ORG 302 / PSY 316", "SPS 303-A / SPS 303-B"],
      ["PSY 350", "PSY 311 / PSY 341", "PSY 350", "PSY 311 / PSY 341", "PRAYER"],
      ["PSY 350", "PSY 311 / PSY 341", "", "PSY 360 / PSY 361", "PRAYER"],
      ["", "PSY 360 / PSY 361", "", "PSY 360 / PSY 361", "SPS 303-1 D"],
      ["", "PSY 315 / PSY 364", "", "PSY 315 / PSY 364", "SPS 303-2 D"],
      ["", "PSY 315 / PSY 364", "", "PSY 314 / PSY 443", "SPS 303-3 D"],
      ["", "PSY 314 / PSY 443", "", "PSY 314 / PSY 443", ""],
      ["", "", "", "", ""]
    ]
  },
  "psy|5": {
    "note": "2 cores at the same times as Year 2: PSY 304 (labs on Friday), PSY 305, PSY 312, PSY 452 (Mon/Wed) or ORG 302, PSY 303, PSY 366 (Tue/Thu). 3 area electives (placeholders) on Tue/Thu.",
    "grid": [
      ["", "", "", "", ""],
      ["PSY 304", "AREA A", "PSY 304", "AREA A", ""],
      ["PSY 304", "AREA A", "", "AREA B / ORG 302", ""],
      ["", "AREA B / ORG 302", "", "AREA B / ORG 302", ""],
      ["PSY 305", "AREA C", "PSY 305", "AREA C", "PRAYER"],
      ["PSY 305", "AREA C", "PSY 312", "", "PRAYER"],
      ["PSY 312", "", "PSY 312", "", "PSY 304-A L"],
      ["", "PSY 303", "", "PSY 303", "PSY 304-B L"],
      ["", "PSY 303", "PSY 452", "PSY 366", "PSY 304-C L"],
      ["PSY 452", "PSY 366", "PSY 452", "PSY 366", ""],
      ["", "", "", "", ""]
    ]
  },
  "psy|6": {
    "note": "3 area and 2 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", ""],
      ["AREA A", "", "AREA B", "", ""],
      ["AREA B", "", "AREA B", "", ""],
      ["AREA C", "", "AREA C", "", "PRAYER"],
      ["AREA C", "", "FREE A", "", "PRAYER"],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE B", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "psy|7": {
    "note": "5 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", ""],
      ["FREE E", "", "FREE E", "", ""],
      ["FREE E", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "vacd|0": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "vacd|1": {
    "note": "Same as IE Year 1: first-year courses keep SU's times (locked), one clash-free set of SU sections.",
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
  "vacd|2": {
    "note": "VA 201 and VA 203 are 4 h studios: each takes a whole Mon/Wed block (2 h + 2 h). 1 core from list 1 on Tue/Thu: HART 292, VA 430. University courses: HUM 201, 202, 207 at this year's SU times. PROJ 201 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["", "HART 292", "", "HART 292", ""],
      ["", "HART 292", "HUM 202", "HUM 201-A D / HUM 202-A D / HUM 207-A D", ""],
      ["", "", "HUM 202", "HUM 201-B D / HUM 202-B D / HUM 207-B D", ""],
      ["VA 201", "HUM 201", "VA 201", "", "PRAYER"],
      ["VA 201", "HUM 201", "VA 201", "", "PRAYER"],
      ["", "HUM 207", "", "HUM 201-C D / HUM 202-C D / HUM 207-C D", ""],
      ["VA 203", "HUM 207", "VA 203", "HUM 201-D D / HUM 202-D D / HUM 207-D D", ""],
      ["VA 203", "", "VA 203", "VA 430", ""],
      ["", "VA 430", "", "VA 430", ""],
      ["", "", "", "", ""]
    ]
  },
  "vacd|3": {
    "note": "VA 301 (4 h studio, whole Mon/Wed block) and VA 303 (Tue/Thu). Both are only in SU's Fall timetable, so their hours are Fall's. 2 cores from list 1: HART 293, VA 315 (SU offers only these two in Spring). 1 core from list 2: VA 202, VA 302 (whole Mon/Wed blocks), VA 204 (whole Tue/Thu block), VA 234. SPS 303 keeps this year's SU times. VA 300 has no fixed time.",
    "grid": [
      ["", "", "", "", ""],
      ["VA 301", "VA 303", "VA 301", "VA 303", ""],
      ["VA 301", "VA 303", "VA 301", "HART 293", "SPS 303-A / SPS 303-B"],
      ["", "HART 293", "", "HART 293", "SPS 303-A / SPS 303-B"],
      ["VA 202", "VA 315", "VA 202", "VA 315", "PRAYER"],
      ["VA 202", "VA 315", "VA 202", "VA 234", "PRAYER"],
      ["", "VA 234", "", "VA 234", "SPS 303-1 D"],
      ["VA 302", "VA 204", "VA 302", "VA 204", "SPS 303-2 D"],
      ["VA 302", "VA 204", "VA 302", "VA 204", "SPS 303-3 D"],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "vacd|4": {
    "note": "3 cores from list 2, but SU offers list 2 only in Spring: VA 402, VA 404 and VA 234 are placed here with their Spring hours (VA 234 also in Year 2 Spring, a different term). 3 area electives (placeholders) on Tue/Thu. More core electives placed here so every core course has a time and runs in both terms: HART 413, HART 426, VA 304, VA 420. HART 413, HART 426, VA 304, VA 420 have no time in SU's timetable this year, so 3 h of lecture is assumed.",
    "grid": [
      ["", "", "", "", ""],
      ["VA 402", "AREA A", "VA 402", "AREA A", ""],
      ["VA 402", "AREA A", "VA 402", "HART 413 / VA 304", ""],
      ["", "HART 413 / VA 304", "", "HART 413 / VA 304", ""],
      ["", "AREA B", "", "AREA B", "PRAYER"],
      ["", "AREA B", "", "VA 234 / VA 420", "PRAYER"],
      ["", "VA 234 / VA 420", "", "VA 234 / VA 420", ""],
      ["VA 404", "AREA C", "VA 404", "AREA C", ""],
      ["VA 404", "AREA C", "", "HART 426", ""],
      ["", "HART 426", "", "HART 426", ""],
      ["", "", "", "", ""]
    ]
  },
  "vacd|5": {
    "note": "VA 401 (4 h studio, whole Mon/Wed block) and VA 403. Both are only in SU's Fall timetable, so their hours are Fall's. 3 area electives (placeholders) on Tue/Thu.",
    "grid": [
      ["", "", "", "", ""],
      ["VA 401", "AREA A", "VA 401", "AREA A", ""],
      ["VA 401", "AREA A", "VA 401", "", ""],
      ["", "", "", "", ""],
      ["VA 403", "AREA B", "VA 403", "AREA B", "PRAYER"],
      ["VA 403", "AREA B", "", "", "PRAYER"],
      ["", "", "", "", ""],
      ["", "AREA C", "", "AREA C", ""],
      ["", "AREA C", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "vacd|6": {
    "note": "2 area and 3 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["AREA A", "", "AREA A", "", ""],
      ["AREA A", "", "AREA B", "", ""],
      ["AREA B", "", "AREA B", "", ""],
      ["FREE A", "", "FREE A", "", "PRAYER"],
      ["FREE A", "", "FREE B", "", "PRAYER"],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", ""],
      ["FREE C", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  },
  "vacd|7": {
    "note": "4 free electives (placeholders) on Mon/Wed.",
    "grid": [
      ["", "", "", "", ""],
      ["FREE A", "", "FREE A", "", ""],
      ["FREE A", "", "FREE B", "", ""],
      ["FREE B", "", "FREE B", "", ""],
      ["FREE C", "", "FREE C", "", "PRAYER"],
      ["FREE C", "", "FREE D", "", "PRAYER"],
      ["FREE D", "", "FREE D", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""]
    ]
  }
};
