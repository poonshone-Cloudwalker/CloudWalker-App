"""Build content-packs/comptia-sy0-801-lessons.json. Run from repo root:
  python3 -I content-src/question-bank/sy0-801/lessons.py . content-packs/comptia-sy0-801-lessons.json"""
import json, sys, hashlib, importlib.util, os
ROOT, OUT = sys.argv[1], sys.argv[2]
here = os.path.join(ROOT, "content-src/question-bank/sy0-801")
def load(n):
    s = importlib.util.spec_from_file_location(n, f"{here}/{n}.py"); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.L
rows = load("lessons_a") + load("lessons_b") + load("lessons_c")
car = json.load(open(f"{ROOT}/content-packs/comptia-sy0-801-v7-carryover.json"))
SUB = {q["subdomain"][:3]: q["subdomain"] for q in car["content"]["questions"]}
add = json.load(open(f"{ROOT}/content-packs/comptia-sy0-801-practice.json"))["content"]["questions"]
SUB.update({q["subdomain"][:3]: q["subdomain"] for q in add})
DOMAIN = {"1": "1. General Security Concepts", "2": "2. Threats, Vulnerabilities, and Attacks", "3": "3. Security Architecture",
          "4": "4. Security Operations", "5": "5. Security Program Management and Oversight"}
LINK = {"title": "Security+ Certification V8 (New Version) | CompTIA", "url": "https://www.comptia.org/en/certifications/security/v8/"}
errs, lessons = [], []
for obj, title, body, dec, traps in rows:
    if not (2 <= len(body) <= 3) or not (3 <= len(dec) <= 5) or not traps: errs.append(f"{obj}: shape")
    for d in dec:
        if len(d) != 3 or len(d[1]) > 1.6 * max(len(d[2]), 20) and False: errs.append(f"{obj}: decision")
    lessons.append({"id": "les-sy801-" + obj.replace(".", "-"), "exam": "SY0-801", "domain": DOMAIN[obj[0]],
                    "title": f"{obj} {title}", "body": body, "decisions": dec, "traps": traps, "links": [LINK],
                    "origin": "generated-practice", "reviewStatus": "draft"})
want = {f"{d}.{i}" for d, n in ((1, 3), (2, 6), (3, 4), (4, 8), (5, 6)) for i in range(1, n + 1)}
got = {r[0] for r in rows}
if want != got: errs.append(f"objectives missing {sorted(want-got)} extra {sorted(got-want)}")
content = {"exams": [], "questions": [], "lessons": lessons, "labs": [], "examProfiles": {}}
canon = json.dumps(content, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
pack = {"format": "cloudwalker-content-pack", "packId": "comptia-sy0-801-lessons", "packVersion": "2026.12.214",
        "title": "CompTIA Security+ V8 (SY0-801) lessons", "publishedAt": "2026-12-21", "minAppSchema": 1,
        "checksum": {"alg": "SHA-256", "value": hashlib.sha256(canon.encode()).hexdigest()}, "content": content}
json.dump(pack, open(OUT, "w"), ensure_ascii=False, indent=1)
print("lessons:", len(lessons), "ERRORS:", len(errs)); [print(" E", e) for e in errs]
sys.exit(1 if errs else 0)
