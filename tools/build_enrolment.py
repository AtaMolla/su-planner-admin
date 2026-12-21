"""Build data/enrolment.js: how many students are in each lecture section of every program's required courses, core, area and free electives, and of the first-year courses, this semester.

Usage:
    python tools/build_enrolment.py          every section again
    python tools/build_enrolment.py --add    only sections not in the file yet (their date goes in "added")

Reads one page at a time, 15-20 minutes in all: SU's server fails when asked for several at once.
Reads SU's public class search (Banner), the "Seats: capacity, actual, remaining" line of every section.
The courses are the ones in data/draft-ie.js plus the required courses, core, area and free electives of every program in requirements.js;
the semester is the one in data/courses.js.
"""
import datetime
import http.client
import json
import pathlib
import re
import sys
import time
import urllib.request

DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
URL = "https://suis.sabanciuniv.edu/prod/bwckschd.p_disp_detail_sched?term_in=%s&crn_in=%s"
NOT_CORE = ("UC_", "FC_")   # every other group is required, a core elective (CEL, COR, C1, CE1, MEL, ...), an area elective (AEL, ARE) or a free elective (FEL, FRE)
SEATS = re.compile(r"Seats\s+(\d+)\s+(\d+)\s+(-?\d+)")


def fetch(term, crn):
    for attempt in range(3):
        try:
            req = urllib.request.Request(URL % (term, crn), headers={"User-Agent": "course-seat-reader/1.0"})
            page = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
            time.sleep(0.5)  # be gentle with the university server
            m = SEATS.search(re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", page)))
            return crn, ([int(m.group(1)), int(m.group(2))] if m else None)
        except (OSError, http.client.HTTPException) as error:
            print(crn, error, flush=True)
            time.sleep(5 * (attempt + 1))
    return crn, None


def main():
    text = (DATA / "courses.js").read_text(encoding="utf-8")
    courses = json.loads(text[text.index("=") + 1:].strip().rstrip(";"))
    wanted = set(re.findall(r"code: '([^']+)'", (DATA / "draft-ie.js").read_text(encoding="utf-8")))
    text = (DATA / "requirements.js").read_text(encoding="utf-8")
    req = json.loads(text[text.index("=") + 1:].strip().rstrip(";"))
    for pid in req["programs"]:
        terms = req["programs"][pid]["terms"]
        for g in terms[max(terms)]:
            if not any(k in g["id"] for k in NOT_CORE):
                wanted |= set(req["pools"][g["pool"]])
    wanted |= {c["code"] for c in courses["courses"] if re.match(r"[A-Z]+ [01]\d\d", c["code"])}   # first-year courses
    crns = [s["crn"] for c in courses["courses"] if c["code"] in wanted for k in c["classes"] if not k.get("type") or (c["code"] == "CIP 101" and k["type"] == "N") for s in k["sections"]]
    old = None
    if "--add" in sys.argv:
        text = (DATA / "enrolment.js").read_text(encoding="utf-8")
        old = json.loads(text[text.index("=") + 1:].strip().rstrip(";"))
        crns = [c for c in crns if c not in old["seats"]]
    got = dict(fetch(courses["term"], crn) for crn in crns)
    missing = [c for c, v in got.items() if v is None]
    today = datetime.date.today().isoformat()
    if old:
        out = {**old, "seats": {**old["seats"], **{c: v for c, v in got.items() if v}}}
        out["added"] = {**old.get("added", {}), **{c: today for c, v in got.items() if v}}
    else:
        out = {"term": courses["term"], "date": today, "seats": {c: v for c, v in got.items() if v}}
    (DATA / "enrolment.js").write_text("/* Lecture sections of every program's required courses, core, area and free electives: CRN -> [seats, students enrolled]; \"added\": CRN -> date, for sections read later than \"date\". Written by tools/build_enrolment.py */\nwindow.ENROLMENT = "
                                       + json.dumps(out, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(len(crns), "sections, missing:", missing)


if __name__ == "__main__":
    main()
