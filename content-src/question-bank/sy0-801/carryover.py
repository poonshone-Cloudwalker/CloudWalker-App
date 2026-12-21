"""Build comptia-sy0-801-v7-carryover.json: SY0-701 questions that still apply to SY0-801 (V8),
re-mapped to the 27 V8 objectives.  Run from the repo root:
  python3 -I content-src/question-bank/sy0-801/carryover.py . content-packs/comptia-sy0-801-v7-carryover.json
"""
import json, glob, re, sys, hashlib, collections
ROOT, OUT = sys.argv[1], sys.argv[2]

F = json.load(open(f"{ROOT}/src/content/bank/bank-head.json"))["fields"]
V7, BUILTIN = {}, {}
for f in sorted(glob.glob(f"{ROOT}/src/content/bank/chunk-*.json")):
    for r in json.load(open(f)):
        q = dict(zip(F, r))
        if q["exam_code"] == "SY0-701": V7[q["id"]] = q; BUILTIN[q["id"]] = q
# answer-length and practice packs replace or add by id, as the app does
for f in ("builtin-sy701-option-length.json", "comptia-sy0-701-practice.json"):
    for q in json.load(open(f"{ROOT}/content-packs/{f}"))["content"]["questions"]:
        if q["exam_code"] == "SY0-701": V7[q["id"]] = q
# an older answer-length pack merged the wrong-option text into the answer explanation for a few questions; use the original split
for vid, q in V7.items():
    if vid in BUILTIN and not (q.get("distractor_summary") or "").strip() and not q.get("distractor_rationales"):
        b = BUILTIN[vid]; assert q["correct_rationale"].strip() == (b["correct_rationale"].strip() + " " + b["distractor_summary"].strip()).strip()
        q["correct_rationale"], q["distractor_summary"] = b["correct_rationale"], b["distractor_summary"]

# V7 questions on topics that V8 no longer lists (per published comparisons of the two objective lists)
DROP = {
 "comptia-secplus-033": "typosquatting", "comptia-secplus-035": "pretexting",
 "comptia-secplus-141": "attribute-based access control", "comptia-secplus-145": "password vaulting",
 "comptia-secplus-227": "RFID cloning", "comptia-secplus-048": "mobile side loading",
 "comptia-secplus-223": "mobile jailbreaking", "comptia-secplus-172": "risk appetite types",
}
# V7 objective -> V8 objective
MAP = {"1.1": "1.1", "1.2": "1.1", "1.3": "1.2", "1.4": "1.3",
       "2.1": "2.2", "2.2": None, "2.3": "2.4", "2.4": "2.5", "2.5": "4.1",
       "3.1": "3.1", "3.2": "3.2", "3.3": "3.3", "3.4": "3.4",
       "4.1": "4.1", "4.2": "4.2", "4.3": "4.3", "4.4": "4.4", "4.5": "4.1", "4.6": "4.5",
       "4.7": "4.6", "4.8": "4.7", "4.9": "4.8",
       "5.1": "5.1", "5.2": "5.2", "5.3": "5.3", "5.4": "5.4", "5.5": "5.5", "5.6": "5.6"}
# V7 2.2 covered vectors and attack surfaces; V8 splits them into 2.3 and 2.4
V22_TO_24 = {"comptia-secplus-039", "comptia-secplus-219"}   # default credentials, open ports
SUB = {
 "1.1": "1.1 Explain security concepts and controls", "1.2": "1.2 Given a scenario, demonstrate the impact of change management processes on security",
 "1.3": "1.3 Explain the importance of using appropriate cryptographic solutions",
 "2.2": "2.2 Describe common threat actors and motivations", "2.3": "2.3 Describe threat vectors and sources",
 "2.4": "2.4 Explain types of vulnerabilities and attack surfaces", "2.5": "2.5 Given a scenario, analyze indicators of malicious activity",
 "3.1": "3.1 Compare and contrast security implications of different architecture models",
 "3.2": "3.2 Given a scenario, manage the security architecture to best protect the infrastructure",
 "3.3": "3.3 Summarize concepts and strategies used to protect data",
 "3.4": "3.4 Explain the importance of resilience and recovery in security architecture",
 "4.1": "4.1 Given a scenario, apply mitigating controls, techniques, and solutions to secure the environment",
 "4.2": "4.2 Explain the security implications of proper hardware, software, and data asset management",
 "4.3": "4.3 Given a scenario, perform tasks associated with vulnerability management",
 "4.4": "4.4 Explain security alerting and monitoring concepts and tools",
 "4.5": "4.5 Given a scenario, apply concepts related to identity and access management",
 "4.6": "4.6 Given a scenario, apply automation and orchestration solutions to secure operations",
 "4.7": "4.7 Summarize concepts associated with incident response activities",
 "4.8": "4.8 Given a scenario, use data, artifacts and sources to support a security investigation",
 "5.1": "5.1 Explain the importance of governance, risk, and compliance artifacts",
 "5.2": "5.2 Explain the impact of risk management processes on the security of the organization",
 "5.3": "5.3 Explain the assessment and management processes associated with third-party risk",
 "5.4": "5.4 Summarize elements of effective security compliance", "5.5": "5.5 Explain concepts associated with audit and assessment activities",
 "5.6": "5.6 Given a scenario, apply security awareness concepts to improve organizational security"}
DOMAIN = {"1": "1. General Security Concepts", "2": "2. Threats, Vulnerabilities, and Attacks", "3": "3. Security Architecture",
          "4": "4. Security Operations", "5": "5. Security Program Management and Oversight"}
V8LINK = {"title": "Security+ Certification V8 (New Version) | CompTIA", "url": "https://www.comptia.org/en/certifications/security/v8/"}
GUIDE = "Carried over from SY0-701 and re-mapped to the SY0-801 (V8) objective list; the full V8 objectives PDF was not read, so check the mapping"

base = json.load(open(f"{ROOT}/content-packs/comptia-sy0-801-practice.json"))
EXAMS, PROFILE = base["content"]["exams"], base["content"]["examProfiles"]["SY0-801"]
EXAM_NAME = base["content"]["questions"][0]["exam"]

qs, dropped, errs = [], [], []
for vid in sorted(V7):
    v = V7[vid]
    if vid in DROP: dropped.append((vid, DROP[vid])); continue
    m = re.match(r"(\d\.\d+)", v["subdomain"]); v7obj = m.group(1)
    v8 = MAP[v7obj]
    if v8 is None: v8 = "2.4" if vid in V22_TO_24 else "2.3"
    n = vid.rsplit("-", 1)[1]
    tags = [t for t in (v.get("tags") or []) if not t.startswith("obj-")] + ["obj-" + v8.replace(".", "-"), "carried-from-sy0-701"]
    links = [dict(l) for l in (v.get("docLinks") or [])]
    for l in links:
        if "/security/v7" in l["url"]: l.update(V8LINK)
    q = {"id": f"comptia-sy801-c{n}", "source_id": vid, "exam": EXAM_NAME, "exam_code": "SY0-801",
         "domain": DOMAIN[v8[0]], "domain_number": int(v8[0]), "subdomain": SUB[v8],
         "question_type": v["question_type"], "difficulty": v["difficulty"], "services": list(v.get("services") or []), "tags": tags,
         "question": v["question"], "options": list(v["options"]), "correct_index": int(v["correct_index"]),
         "correct_rationale": v["correct_rationale"], "distractor_summary": v.get("distractor_summary") or "",
         "docLinks": links, "origin": v.get("origin") if v.get("origin") in ("reserve", "generated-practice") else "reserve",
         "reviewStatus": "needs-review", "examGuideVersion": GUIDE}
    if v.get("distractor_rationales"): q["distractor_rationales"] = list(v["distractor_rationales"])
    if v.get("difficulty_source"): q["difficulty_source"] = v["difficulty_source"]
    # sanity
    if not (2 <= len(q["options"]) <= 6 and 0 <= q["correct_index"] < len(q["options"])): errs.append(f"{q['id']}: bad options")
    if not q["distractor_summary"].strip() and not q.get("distractor_rationales"): errs.append(f"{q['id']}: no wrong-answer note")
    qs.append(q)
ids = [q["id"] for q in qs]
if len(ids) != len(set(ids)): errs.append("duplicate ids")

content = {"exams": EXAMS, "questions": qs, "examProfiles": {"SY0-801": PROFILE}}
canon = json.dumps(content, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
pack = {"format": "cloudwalker-content-pack", "packId": "comptia-sy0-801-v7-carryover", "packVersion": "2026.12.213",
        "title": "CompTIA Security+ V8 (SY0-801): questions carried over from SY0-701",
        "publishedAt": "2026-12-21", "minAppSchema": 1,
        "checksum": {"alg": "SHA-256", "value": hashlib.sha256(canon.encode("utf-8")).hexdigest()}, "content": content}
json.dump(pack, open(OUT, "w"), ensure_ascii=False, indent=1)
print("V7 questions:", len(V7), " carried:", len(qs), " dropped:", len(dropped))
for d in dropped: print("  dropped", d)
print("by V8 domain:", dict(sorted(collections.Counter(q["domain_number"] for q in qs).items())))
print("by V8 objective:", dict(sorted(collections.Counter(q["subdomain"][:3] for q in qs).items())))
print("origins:", dict(collections.Counter(q["origin"] for q in qs)), " with docLinks:", sum(1 for q in qs if q["docLinks"]))
print("ERRORS:", len(errs)); [print("  E", e) for e in errs]
sys.exit(1 if errs else 0)
