/* Block plans: one week grid per program and suggested-plan semester (blocks.html).
   Key "program|semester": semester 0 = Year 1 Fall, 1 = Year 1 Spring … 7 = Year 4 Spring.
   grid = 11 rows (08:40 … 18:40) × 5 days (Mon … Fri); a cell holds course codes, several split by " / ".
   Edits on the page are kept in the browser; "Download data file" writes this file again. */
window.BLOCK_PLANS = {
  "ie|4": {
    "note": "Required with recitation/lab on Mon/Wed, cores on Tue/Thu, recitations and labs on Friday.",
    "grid": [
      ["", "", "", "", ""],
      ["IE 312", "IE 304", "IE 312", "IE 304", "IE 312 R"],
      ["IE 312", "IE 304", "IE 305", "IE 401", "IE 305 R"],
      ["IE 305", "IE 401", "IE 305", "IE 401", "IE 305 R"],
      ["ENS 209", "IE 404", "ENS 209", "IE 404", "PRAYER"],
      ["ENS 209", "IE 404", "PHYS 113", "IE 405", "PRAYER"],
      ["PHYS 113", "IE 405", "PHYS 113", "IE 405", "ENS 209 L"],
      ["", "", "", "", "ENS 209 L"],
      ["", "", "", "", "PHYS 113 L"],
      ["", "", "", "", "PHYS 113 L"],
      ["", "", "", "", ""]
    ]
  }
};
