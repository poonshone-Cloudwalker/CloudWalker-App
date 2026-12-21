"""Build and check comptia-sy0-801-practice.json (Security+ V8 additions) from batch modules.
usage: python3 -I build.py <repo> <out.json> batch1 [batch2 ...]
"""
import sys, os, json, re, hashlib, importlib.util, collections, difflib

REPO, OUT, BATCHES = sys.argv[1], sys.argv[2], sys.argv[3:]
HERE = os.path.dirname(os.path.abspath(__file__))
EXAM = "CompTIA Security+ (SY0-801)"
GUIDE = "CompTIA Security+ V8 (SY0-801) exam objectives summary on comptia.org and published summaries of the V8 objectives (read 2026-12-21); the full objectives PDF was not read"
PREFIX, START = "comptia-sy801", 1
PACK_ID = "comptia-sy0-801-practice"

sys.path.insert(0, os.path.join(HERE, "..", "tools"))
import gap
_bank, _exams, _packs = gap.load("HEAD")
existing = [dict(q, domain_number=int(q["domain"].split(".")[0])) for q in _bank.values()
            if q["exam_code"] == "SY0-701"]

# every id in the app (built-in bank + all packs) for uniqueness
head = json.load(open(f"{REPO}/src/content/bank/bank-head.json"))
all_ids = set()
for f in sorted(os.listdir(f"{REPO}/src/content/bank")):
    if f.startswith("chunk"):
        all_ids |= {r[0] for r in json.load(open(f"{REPO}/src/content/bank/{f}"))}
for f in os.listdir(f"{REPO}/content-packs"):
    if f.endswith(".json") and f != "index.json" and f != os.path.basename(OUT):
        pk = json.load(open(f"{REPO}/content-packs/{f}"))
        if pk.get("packId") == PACK_ID:  # this pack itself
            continue
        all_ids |= {q["id"] for q in pk["content"].get("questions", [])}

errs, warns, qs = [], [], []
n = START
for b in BATCHES:
    spec = importlib.util.spec_from_file_location(b, f"{HERE}/{b}.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    dn = int(m.DOMAIN.split(".")[0])
    for i, s in enumerate(m.Q):
        qid = f"{PREFIX}-{n:03d}"; n += 1
        tag = f"{b}#{i+1} {qid}"
        q = {"id": qid, "exam": EXAM, "exam_code": "SY0-801", "domain": m.DOMAIN, "domain_number": dn,
             "subdomain": m.SUB[s["sub"]], "question_type": s["type"], "difficulty": s["diff"],
             "services": s["services"], "tags": s["tags"] + ["obj-" + s["obj"].replace(".", "-")],
             "question": s["q"], "options": s["opts"], "correct_index": s["ci"],
             "correct_rationale": s["rat"], "distractor_rationales": s["drs"], "distractor_summary": s["summ"],
             "docLinks": [{"title": m.LINKS[k][0], "url": m.LINKS[k][1]} for k in s["links"]],
             "examGuideVersion": GUIDE, "origin": "generated-practice", "reviewStatus": "draft", "qtype": "single"}
        if not s["obj"].startswith(s["sub"]): errs.append(f"{tag}: obj {s['obj']} not in sub {s['sub']}")
        if len(q["options"]) != 4: errs.append(f"{tag}: {len(q['options'])} options")
        if len(q["distractor_rationales"]) != len(q["options"]): errs.append(f"{tag}: distractor_rationales length")
        if not (0 <= q["correct_index"] < 4): errs.append(f"{tag}: correct_index")
        elif q["distractor_rationales"][q["correct_index"]] != "": errs.append(f"{tag}: correct option has a distractor rationale")
        if any(not d.strip() for j, d in enumerate(q["distractor_rationales"]) if j != q["correct_index"]): errs.append(f"{tag}: empty distractor rationale")
        if len(set(o.strip().lower() for o in q["options"])) != 4: errs.append(f"{tag}: duplicate options")
        if q["question_type"] not in ("scenario", "concept"): errs.append(f"{tag}: question_type")
        if q["difficulty"] not in ("easy", "medium", "hard"): errs.append(f"{tag}: difficulty")
        for o in q["options"]:
            if re.search(r"\b(all|none) of the above\b", o, re.I): errs.append(f"{tag}: 'of the above' option")
        if qid in all_ids: errs.append(f"{tag}: id already used in the app")
        L = [len(o) for o in q["options"]]; c = L[q["correct_index"]]
        if c == max(L) and c > 1.25 * sorted(L)[-2]: warns.append(f"{tag}: correct option is clearly the longest ({c} vs {sorted(L)[-2]})")
        if c == min(L) and c < 0.6 * sorted(L)[1]: warns.append(f"{tag}: correct option is clearly the shortest")
        for l in q["docLinks"]:
            if not l["url"].startswith("https://"): errs.append(f"{tag}: non-https link")
        qs.append(q)

# near-duplicate stems against the existing bank and within the new set
def norm(t): return re.sub(r"[^a-z0-9 ]", "", t.lower())
pool = [(q["id"], norm(q["question"])) for q in existing]
for q in qs:
    a = norm(q["question"])
    for pid, p in pool:
        r = difflib.SequenceMatcher(None, a, p).ratio()
        if r > 0.6: warns.append(f"{q['id']}: stem {r:.2f} similar to {pid}")
    pool.append((q["id"], a))

allq = existing + qs
dom = collections.Counter(q["domain_number"] for q in allq)
pos = collections.Counter(q["correct_index"] for q in qs)
pos_all = collections.Counter(q["correct_index"] for q in allq)
types = collections.Counter(q["question_type"] for q in qs); diffs = collections.Counter(q["difficulty"] for q in qs)
objs = collections.Counter(next(t for t in q["tags"] if t.startswith("obj-")) for q in qs)

PROFILE = {"name": "CompTIA Security+ (V8)", "vendor": "CompTIA", "cloud": "neutral", "level": "associate",
  "questions": 90, "questionRange": None, "questionsAreMax": True, "durationMin": 90, "passScore": 750, "scale": "100\u2013900",
  "priceUSD": None, "status": "active",
  "statusNote": "Launched November 17, 2026 and recommended by CompTIA. SY0-701 (V7) stays available in English until June 11, 2027. This bank is the V8 additions (such as the AI objective) plus questions carried over from SY0-701 that still apply, so install both SY0-801 question packs.",
  "domains": [["General security concepts", 16], ["Threats, vulnerabilities, and attacks", 24], ["Security architecture", 19], ["Security operations", 27], ["Security program management and oversight", 14]],
  "sourceUrl": "https://www.comptia.org/en/certifications/security/v8/", "guideUrl": None, "lastVerified": "2026-12-21", "verified": True}
EXAMS = [{"code": "SY0-801", "name": "CompTIA Security+ (V8)", "vendor": "CompTIA", "tier": "associate", "id_prefix": "comptia-sy801",
          "domain_weights": {"1": 16, "2": 24, "3": 19, "4": 27, "5": 14}}]
content = {"exams": EXAMS, "questions": qs, "examProfiles": {"SY0-801": PROFILE}}
canon = json.dumps(content, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
pack = {"format": "cloudwalker-content-pack", "packId": PACK_ID, "packVersion": "2026.12.212",
        "title": "CompTIA Security+ V8 (SY0-801) additions pack",
        "publishedAt": "2026-12-21", "minAppSchema": 1,
        "checksum": {"alg": "SHA-256", "value": hashlib.sha256(canon.encode("utf-8")).hexdigest()},
        "content": content}
json.dump(pack, open(OUT, "w"), ensure_ascii=False, indent=1)

print(f"new questions: {len(qs)}  ids {qs[0]['id']}..{qs[-1]['id']}" if qs else "no questions")
print("new questions by domain:", dict(sorted(collections.Counter(q["domain_number"] for q in qs).items())))
print("answer positions new:", dict(sorted(pos.items())), " all:", dict(sorted(pos_all.items())))
print("types:", dict(types), " difficulty:", dict(diffs))
print("exam totals types:", dict(collections.Counter(q["question_type"] for q in allq)), " difficulty:", dict(collections.Counter(q["difficulty"] for q in allq)))
print("objectives:", dict(sorted(objs.items())))
print("with docLinks:", sum(1 for q in qs if q["docLinks"]), "/", len(qs))
print("ERRORS:", len(errs)); [print("  E", e) for e in errs]
print("WARNINGS:", len(warns)); [print("  W", w) for w in warns]
sys.exit(1 if errs else 0)
