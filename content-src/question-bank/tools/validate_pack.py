"""Check one CloudWalker content pack before it is sent for review.

usage: python3 validate_pack.py <repo-root> <pack.json> <EXAM-CODE>

Prints the exam's totals (existing + this pack) against the 300-question targets and the mix,
then lists ERRORS (must be fixed) and WARNINGS (should be fixed). Exits 1 if there is any error.
"""
import sys, os, json, re, hashlib, difflib, collections

TARGETS = {
    "SAP-C03": {1: 75, 2: 75, 3: 45, 4: 45, 5: 60},
    "SCS-C03": {1: 48, 2: 42, 3: 54, 4: 60, 5: 54, 6: 42},
    "SOA-C03": {1: 66, 2: 66, 3: 66, 4: 48, 5: 54},
    "AZ-305": {1: 83, 2: 68, 3: 52, 4: 97},
}
HOSTS = {"AZ-305": ("learn.microsoft.com",)}
DEFAULT_HOSTS = ("docs.aws.amazon.com", "aws.amazon.com")
FIELDS = ["id", "exam", "exam_code", "domain", "domain_number", "subdomain", "question_type", "difficulty",
          "services", "tags", "question", "options", "correct_index", "correct_rationale",
          "distractor_rationales", "distractor_summary", "docLinks", "examGuideVersion", "origin",
          "reviewStatus", "qtype"]

REPO, PACK, CODE = sys.argv[1], sys.argv[2], sys.argv[3]


def dnum(q):
    m = re.match(r"\s*(\d+)\.", str(q.get("domain", "")))
    return int(m.group(1)) if m else None

errs, warns = [], []
pack = json.load(open(PACK, encoding="utf-8"))

# ---- pack envelope
if pack.get("format") != "cloudwalker-content-pack": errs.append('pack: "format" must be "cloudwalker-content-pack"')
for k in ("packId", "packVersion", "title", "publishedAt", "minAppSchema", "checksum", "content"):
    if k not in pack: errs.append(f"pack: missing {k}")
content = pack.get("content", {})
if not isinstance(content.get("exams"), list): errs.append('pack: content.exams must be a list ([] for a built-in exam)')
cs = pack.get("checksum", {})
canon = json.dumps(content, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
if cs.get("alg") != "SHA-256": errs.append('pack: checksum.alg must be "SHA-256"')
if cs.get("value") != hashlib.sha256(canon.encode("utf-8")).hexdigest(): errs.append("pack: checksum.value doesn't match content")
qs = content.get("questions", [])

# ---- existing questions for this exam (built-in bank + every other pack), and every id in the app
existing, all_ids = [], set()
head = json.load(open(f"{REPO}/src/content/bank/bank-head.json"))
F = head["fields"]
for f in sorted(os.listdir(f"{REPO}/src/content/bank")):
    if f.startswith("chunk"):
        for r in json.load(open(f"{REPO}/src/content/bank/{f}")):
            d = dict(zip(F, r)); all_ids.add(d["id"])
            if d["exam_code"] == CODE: existing.append(d)
for f in sorted(os.listdir(f"{REPO}/content-packs")):
    if not f.endswith(".json") or f == "index.json" or os.path.abspath(f"{REPO}/content-packs/{f}") == os.path.abspath(PACK): continue
    pk = json.load(open(f"{REPO}/content-packs/{f}"))
    if pk.get("packId") == pack.get("packId"): continue
    if pk.get("format") != "cloudwalker-content-pack":
        warns.append(f"other pack {f} has the wrong format and won't load; remove or fix it"); continue
    for q in pk["content"].get("questions", []):
        if q["id"] in all_ids: continue  # a fix pack that overrides a built-in question
        all_ids.add(q["id"])
        if q.get("exam_code") == CODE: existing.append(q)
subs = {q["subdomain"] for q in existing}
doms = {q["domain"] for q in existing}

# ---- each question
seen = set()
for i, q in enumerate(qs):
    t = f"#{i+1} {q.get('id')}"
    missing = [k for k in FIELDS if k not in q]
    if missing: errs.append(f"{t}: missing fields {missing}"); continue
    if q["id"] in seen: errs.append(f"{t}: duplicate id in pack")
    seen.add(q["id"])
    if q["id"] in all_ids: errs.append(f"{t}: id already used elsewhere in the app")
    if q["exam_code"] != CODE: errs.append(f"{t}: exam_code {q['exam_code']}")
    if q["origin"] != "generated-practice": errs.append(f"{t}: origin must be generated-practice")
    if q["reviewStatus"] != "draft": errs.append(f"{t}: reviewStatus must be draft")
    if q["qtype"] != "single": errs.append(f"{t}: qtype must be single")
    if q["domain"] not in doms: errs.append(f"{t}: unknown domain {q['domain']!r}")
    if q["domain_number"] != dnum(q): errs.append(f"{t}: domain_number doesn't match domain")
    if q["subdomain"] not in subs: errs.append(f"{t}: unknown subdomain {q['subdomain']!r}")
    if q["question_type"] not in ("concept", "scenario"): errs.append(f"{t}: question_type")
    if q["difficulty"] not in ("easy", "medium", "hard"): errs.append(f"{t}: difficulty")
    if not any(re.fullmatch(r"skill-\d+-\d+(-\d+)?", x) for x in q["tags"]): errs.append(f"{t}: no skill-x-y-z tag")
    o, ci, dr = q["options"], q["correct_index"], q["distractor_rationales"]
    if len(o) != 4 or len({x.strip().lower() for x in o}) != 4: errs.append(f"{t}: need 4 distinct options")
    if not isinstance(ci, int) or not 0 <= ci <= 3: errs.append(f"{t}: correct_index"); continue
    if len(dr) != 4 or dr[ci] != "" or any(not d.strip() for j, d in enumerate(dr) if j != ci): errs.append(f"{t}: distractor_rationales must be 4 strings, '' only at correct_index")
    if any(re.search(r"\b(all|none) of the above\b", x, re.I) for x in o): errs.append(f"{t}: 'of the above' option")
    if not q["docLinks"]: errs.append(f"{t}: no docLinks")
    for l in q["docLinks"]:
        host = re.sub(r"^https://([^/]+)/.*$", r"\1", l.get("url", ""))
        if not l.get("url", "").startswith("https://") or host not in HOSTS.get(CODE, DEFAULT_HOSTS): errs.append(f"{t}: link not on an allowed official host: {l.get('url')}")
        if not l.get("title"): errs.append(f"{t}: link without title")
    L = [len(x) for x in o]; c = L[ci]
    if c == max(L) and c > 1.25 * sorted(L)[-2]: warns.append(f"{t}: correct option is clearly the longest")
    if c == min(L) and c < 0.6 * sorted(L)[1]: warns.append(f"{t}: correct option is clearly the shortest")

# ---- near-duplicate stems
norm = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower())
pool = [(q["id"], norm(q["question"])) for q in existing]
for q in qs:
    a = norm(q.get("question", ""))
    for pid, p in pool:
        if difflib.SequenceMatcher(None, a, p).ratio() > 0.6: warns.append(f"{q.get('id')}: stem too similar to {pid}")
    pool.append((q.get("id"), a))

# ---- totals
allq = existing + [q for q in qs if "domain" in q]
dom = collections.Counter(dnum(q) for q in allq)
tg = TARGETS.get(CODE)
print(f"{CODE}: existing {len(existing)} + pack {len(qs)} = {len(allq)} (goal 300)")
if tg:
    print("domains (total/target):", {d: f"{dom[d]}/{tg[d]}" for d in tg})
    for d in tg:
        if dom[d] != tg[d]: errs.append(f"domain {d}: {dom[d]} questions, target {tg[d]}")
    for d in dom:
        if d not in tg: errs.append(f"domain {d} doesn't exist for {CODE}")
C = collections.Counter
print("pack mix: types", dict(C(q.get("question_type") for q in qs)), "difficulty", dict(C(q.get("difficulty") for q in qs)), "answers", dict(sorted(C(q.get("correct_index") for q in qs).items())))
print("exam mix: types", dict(C(q.get("question_type") for q in allq)), "difficulty", dict(C(q.get("difficulty") for q in allq)), "answers", dict(sorted(C(q.get("correct_index") for q in allq).items())))
print("ERRORS:", len(errs)); [print("  E", e) for e in errs]
print("WARNINGS:", len(warns)); [print("  W", w) for w in warns]
sys.exit(1 if errs else 0)
