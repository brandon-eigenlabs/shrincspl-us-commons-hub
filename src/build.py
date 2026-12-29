"""Create the standalone offline Research Library HTML from paired verified tags (zero network access)."""
from __future__ import annotations

import functools
import hashlib
import json
import os
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

here = Path(__file__).resolve().parent
repo = Path(os.environ.get("HUB", here.parent)).resolve()
ed = int(sys.argv[1])
code = f"{ed:03d}"
wiki = f"wiki-{code}"
store = f"edition-{code}"


def git(*args: str) -> bytes:
    return subprocess.check_output(["git", "-C", str(repo), *args])


def at(ref: str, file_path: str) -> bytes:
    return git("show", f"{ref}:{file_path}")


if not __debug__:
    raise SystemExit("Run Python without -O so validation is enabled")


def stanza(name: str) -> dict[str, str]:
    ref = "refs/tags/" + name
    assert git("cat-file", "-t", ref).strip() == b"tag", "Expected annotated tag"
    text = git("cat-file", "-p", ref).decode()
    pairs = re.findall(r"^(Collection|Edition|Approval|Inventory|Store|Reader) (\S+)$", text, re.M)
    assert len(pairs) == len(dict(pairs)) == 6, f"Incomplete or duplicate stanza in {name}"
    return dict(pairs)


tags = stanza(store)
assert tags == stanza(wiki), "Tag stanzas disagree"
for key, name in (("Store", store), ("Reader", wiki)):
    assert tags[key] == git("rev-parse", f"refs/tags/{name}^{{commit}}").decode().strip()
store, wiki = tags["Store"], tags["Reader"]
collection, edition, approval = tags["Collection"], tags["Edition"], tags["Approval"]
assert collection == "0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1"
assert all(re.fullmatch("[0-9a-f]{64}", value) for value in (edition, approval))
report = json.loads(subprocess.check_output(["commons", "verify", approval, "--json"], cwd=repo))
pin = report["pinned_edition"]
assert pin["state"] == "edition" and pin["edition"] == edition
assert any(a["statement"] == approval and a["counted"] == "counted" for a in pin["approvals"])
sig = [
    p
    for p in git("ls-tree", "-r", "--name-only", store).decode("utf-8").splitlines()
    if p.endswith("/" + approval)
]
assert len(sig) == 1, f"Expected single statement file matching approval {approval}, found {sig}"
approved = at(store, sig[0])
assert approved == (repo / sig[0]).read_bytes(), "Tagged approval differs from verified store"
stmt_obj = json.loads(approved)
body = stmt_obj["body"]
assert body["resource"] == collection, "Edition statement resource does not match tag Collection"
if ed >= 2:
    assert body.get("predecessors"), "Incremental edition must list predecessors"


def mapfiles(inv_bytes: bytes, signed: list[dict[str, str]]) -> dict[str, str]:
    inv = json.loads(inv_bytes.decode("utf-8"))
    dig = "sha256:" + hashlib.sha256(inv_bytes).hexdigest()
    files = {m["path"]: m["content"] for m in inv["files"]}
    assert "inventory.json" not in files, "inventory.json must not list itself"
    files["inventory.json"] = dig
    want = Counter([(m["role"], m["content"]) for m in inv["files"]] + [("inventory", dig)])
    assert len(files) == len(inv["files"]) + 1 == len(signed), "Member count mismatch vs inventory"
    assert want == Counter((m["role"], m["content"]) for m in signed), "Signed (role, content) mismatch vs inventory"
    return files


inv_bytes = at(wiki, "inventory.json")
members = mapfiles(inv_bytes, body["contents"]["members"])
assert tags["Inventory"] == members["inventory.json"], "Tag Inventory line mismatch"
paths = git("ls-tree", "-rz", "--name-only", wiki).decode().rstrip("\0").split("\0")
assert sorted(paths) == sorted(members), "Wiki tree differs from inventory"


@functools.cache
def get_bytes(rel_path: str) -> bytes:
    assert rel_path in members, f"Missing {rel_path} in signed inventory"
    raw = at(wiki, rel_path)
    digest = "sha256:" + hashlib.sha256(raw).hexdigest()
    assert digest == members[rel_path], f"SHA-256 mismatch for {rel_path}: {digest} != {members[rel_path]}"
    store_raw = at(store, "blobs/sha256/" + members[rel_path][7:])
    assert store_raw == raw, f"Store blob mismatch for {rel_path}"
    return raw


def get_json(rel_path: str) -> dict | list:
    return json.loads(get_bytes(rel_path).decode("utf-8"))


def split_frontmatter(text: str) -> tuple[dict[str, str], str]:
    lines = text.splitlines()
    if len(lines) < 3 or lines[0].strip() != "---":
        return {}, text
    end = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end = i
            break
    if end is None:
        return {}, text
    meta: dict[str, str] = {}
    for ln in lines[1:end]:
        if ":" in ln and not ln.startswith((" ", "\t", "-")):
            k, v = ln.split(":", 1)
            v = v.strip()
            if len(v) >= 2 and ((v[0] == '"' and v[-1] == '"') or (v[0] == "'" and v[-1] == "'")):
                v = v[1:-1].replace('\\"', '"')
            meta[k.strip()] = v
    prose = "\n".join(lines[end + 1 :]).lstrip("\n")
    return meta, prose


# Include members with no dedicated view, even when new formats are added.
for path in members:
    get_bytes(path)

inv_meta = json.loads(inv_bytes.decode("utf-8"))
graph = get_json("data/semantic-graph.jsonld")
bib = get_json("data/bibliography.json")
frontier = get_json("data/frontier.json")
subs = get_json("data/submissions.json")
leads = get_json("data/leads.json")
_ = get_bytes("data/bibliography.bib")
_ = get_bytes("data/bibliography.csl.json")

# Read Markdown from the verified cache.
inv_by_path = {m["path"]: m for m in inv_meta["files"]}
notes_by_path: dict[str, dict] = {}
for path in sorted(inv_by_path):
    if not path.endswith(".md"):
        continue
    raw_text = get_bytes(path).decode("utf-8")
    fm, prose = split_frontmatter(raw_text)
    notes_by_path[path] = {
        "role": inv_by_path[path]["role"],
        "id": fm.get("id", Path(path).stem),
        "title": fm.get("title", inv_by_path[path].get("title", path)),
        "status": fm.get("status", "verified"),
        "prose": prose,
    }

# Verify cross-references against signed datasets
paper_ids = {p["id"] for p in bib["entries"]}
lead_ids = {q["id"] for q in leads["leads"]}
outcomes = get_json("data/unaccepted.json")["rows"]
outcome_by_id = {r["submission_id"]: r for r in outcomes}
all_ids = [r["submission_id"] for r in frontier["accepted_submissions"] + outcomes]
short_ids = {("aec5ec43" if uid.startswith("baseline-") else uid[:8]): uid for uid in all_ids}
assert len(short_ids) == len(all_ids), "Ambiguous or duplicate submission"
assert len({n["id"] for n in subs["nodes"]}) == len(subs["nodes"]), "Duplicate study"
assert all(short_ids[n["short_id"]] == n["id"] for n in subs["nodes"]), "Unknown lineage ID"
assert all(p[7:-3] in paper_ids for p in notes_by_path if p.startswith("papers/")), "Orphan paper Markdown note not in bibliography.json"
assert all(f"leads/{lid}.md" in notes_by_path for lid in lead_ids), "Missing lead Markdown note"

concepts = []
negatives = []
overviews = []
sub_notes = {}

for path, rec in sorted(notes_by_path.items()):
    if path.startswith("concepts/"):
        concepts.append(
            {
                "id": rec["id"],
                "title": rec["title"],
                "status": rec["status"],
                "path": path,
                "prose": rec["prose"],
            }
        )
    elif path.startswith("negatives/"):
        negatives.append(
            {
                "role": rec["role"],
                "id": rec["id"],
                "title": rec["title"],
                "status": rec["status"],
                "path": path,
                "prose": rec["prose"],
            }
        )
    elif path.startswith("overview/"):
        overviews.append(
            {
                "id": rec["id"],
                "title": rec["title"],
                "status": rec["status"],
                "path": path,
                "prose": rec["prose"],
            }
        )
    elif path.startswith("submissions/"):
        sub_notes[rec["id"]] = (path, rec["prose"])

# Attach concept cross-links from JSON-LD graph / structured data
slug_by_digest = {
    f"urn:rc:sha256:{m['content'][7:]}": m["path"] for m in inv_meta["files"]
}
concept_refs: dict[str, dict[str, list[str]]] = {
    c["id"]: {"cites": [], "submissions": [], "relations": []} for c in concepts
}
negative_refs: dict[str, dict[str, list[str]]] = {
    n["id"]: {"cites": [], "submissions": [], "relations": []} for n in negatives
}
for node in graph["@graph"]:
    p = node.get("rc:path", "")
    if p.startswith("concepts/"):
        cid = p[9:-3]
        if cid in concept_refs:
            for item in node.get("yukon:cites", []):
                iid = item.get("@id", "")
                tp = slug_by_digest.get(iid, "")
                if tp.startswith("papers/"):
                    concept_refs[cid]["cites"].append(tp[7:-3])
                elif ":paper:" in iid:
                    pid = iid.rsplit(":paper:", 1)[1]
                    if pid in paper_ids:
                        concept_refs[cid]["cites"].append(pid)
            for item in node.get("prov:wasDerivedFrom", []):
                tp = slug_by_digest.get(item.get("@id", ""), "")
                if tp.startswith("submissions/"):
                    concept_refs[cid]["submissions"].append(tp[12:-3])
            for item in node.get("rc:relations", []):
                tp = slug_by_digest.get(item.get("target", ""), "")
                if tp:
                    concept_refs[cid]["relations"].append(tp)
    elif p.startswith("negatives/"):
        nid = p[10:-3]
        if nid in negative_refs:
            for item in node.get("yukon:cites", []):
                iid = item.get("@id", "")
                tp = slug_by_digest.get(iid, "")
                if tp.startswith("papers/"):
                    negative_refs[nid]["cites"].append(tp[7:-3])
                elif ":paper:" in iid:
                    pid = iid.rsplit(":paper:", 1)[1]
                    if pid in paper_ids:
                        negative_refs[nid]["cites"].append(pid)
            for item in node.get("prov:wasDerivedFrom", []):
                tp = slug_by_digest.get(item.get("@id", ""), "")
                if tp.startswith("submissions/"):
                    negative_refs[nid]["submissions"].append(tp[12:-3])
            for item in node.get("rc:relations", []):
                tp = slug_by_digest.get(item.get("target", ""), "")
                if tp:
                    negative_refs[nid]["relations"].append(tp)

for c in concepts:
    c.update(concept_refs.get(c["id"], {}))
for n in negatives:
    n.update(negative_refs.get(n["id"], {}))

papers_out = []
for p in bib["entries"]:
    ppath = f"papers/{p['id']}.md"
    p_copy = dict(p)
    if ppath in notes_by_path:
        p_copy["path"] = ppath
        p_copy["prose"] = notes_by_path[ppath]["prose"]
    else:
        p_copy["path"] = ""
        p_copy["prose"] = ""
    papers_out.append(p_copy)

leads_out = []
for q in leads["leads"]:
    q_copy = dict(q, path=f"leads/{q['id']}.md")
    q_copy["prose"] = notes_by_path[f"leads/{q['id']}.md"]["prose"]
    leads_out.append(q_copy)

# Merge frontier accepted rows (302-303) and lineage nodes (82-89) into unified submission entries
subs_by_short: dict[str, dict] = {}
for row in frontier["accepted_submissions"]:
    sid_full = row["submission_id"]
    sid = "aec5ec43" if sid_full.startswith("baseline-") else sid_full[:8]
    me = row["metrics_exact"]
    subs_by_short[sid] = {
        "id": sid_full,
        "short": sid,
        "title": f"{sid} ({row['solver']}, S={me['signatureBytes']}, A={me['algorithmBytes']})",
        "author": row["solver"],
        "status": row["status"],
        "promotion_status": row["promotion_status"],
        "created_at": row["created_at"],
        "evaluated_commit": row["evaluated_commit"],
        "S": me["signatureBytes"],
        "A": me["algorithmBytes"],
        "C": me["verificationCycles"],
        "score": me["score"],
        "keygen_bytes": me.get("keygenBytes"),
        "sign_bytes": me.get("signBytes"),
        "verify_bytes": me.get("verifyBytes"),
        "scoreScope": "official",
        "verified_parents": [],
        "editorial_related": [],
        "concepts": [],
        "study": False,
    }

for node in subs["nodes"]:
    sid = node["short_id"]
    me = node["metrics_exact"]
    has_study = sid in sub_notes
    prev = subs_by_short.get(sid, {})
    merged = {
        **prev,
        "id": node["id"],
        "short": sid,
        "title": node["title"],
        "author": prev.get("author", node["author"]),
        "status": node["status"],
        "promotion_status": node["promotion_status"],
        "created_at": prev["created_at"] if prev else outcome_by_id[node["id"]]["created_at"],
        "evaluated_commit": prev.get("evaluated_commit", node["evaluated_commit"]),
        "alternate_source": node["evaluated_commit"] if prev and prev["evaluated_commit"] != node["evaluated_commit"] else None,
        "S": me["signatureBytes"],
        "A": me["algorithmBytes"],
        "C": me["verificationCycleBound"],
        "score": me["score"],
        "keygen_bytes": me.get("keygenBytes") or prev.get("keygen_bytes"),
        "sign_bytes": me.get("signBytes") or prev.get("sign_bytes"),
        "verify_bytes": me.get("verifyBytes") or prev.get("verify_bytes"),
        "scoreScope": me["scoreScope"],
        "verified_parents": node["verified_parents"],
        "editorial_related": node["editorial_related"],
        "concepts": node["concepts"],
        "mechanism": node["mechanism"],
        "evidence": node["evidence"],
        "caveats": node["caveats"],
        "study": has_study,
    }
    if has_study:
        merged["path"], merged["prose"] = sub_notes[sid]
    # Use official standings for overlapping fields. Keep study-only metadata.
    if prev:
        for field in ("S", "A", "C", "score", "status", "promotion_status", "scoreScope"):
            merged[field] = prev[field]
    subs_by_short[sid] = merged

submissions_out = sorted(
    subs_by_short.values(),
    key=lambda x: (x["created_at"], x["short"]),
)

assert len({s["short"] for s in submissions_out}) == len(submissions_out), "Short submission ID collision"

payload = {
    "edition": code,
    "collection": collection,
    "digest": edition,
    "approval": approval,
    "inventory": members["inventory.json"],
    "snapshot": frontier["captured_at"],
    "evaluator": frontier["evaluator_commit"],
    "papers": papers_out,
    "concepts": concepts,
    "leads": leads_out,
    "negatives": negatives,
    "overviews": overviews,
    "submissions": submissions_out,
    "commons_md": notes_by_path.get("COMMONS.md", {}).get("prose", ""),
    "readme_md": notes_by_path.get("README.md", {}).get("prose", ""),
}

packed = (
    json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    .replace("&", r"\u0026")
    .replace("<", r"\u003c")
    .replace(">", r"\u003e")
)


def reader_asset(name: str) -> str:
    return (here / name).read_text(encoding="utf-8")


template = (here / "index.tpl").read_text(encoding="utf-8")
output = (
    template.replace("@@CODE@@", code)
    .replace("@@CSS@@", reader_asset("library.css"))
    .replace("@@JS@@", reader_asset("library.js"))
    .replace("@@JSON@@", packed)
)
assert not re.search(
    r"/Users/|/private/|PRIVATE KEY|YUKON_API_TOKEN|solverAccountId|@@[A-Z]+@@",
    output,
), "Forbidden secret, local path, or unresolved placeholder in built HTML"

target = Path(os.environ.get("DEST", here / "publish"))
target.mkdir(parents=True, exist_ok=True)
(target / "index.html").write_text(output, encoding="utf-8")
print(
    f"edition {code}: {len(output.encode('utf-8'))} bytes | "
    f"verified {len(inv_meta['files'])+1} members | "
    f"papers={len(papers_out)} subs={len(submissions_out)} concepts={len(concepts)} leads={len(leads_out)} negatives={len(negatives)}"
)
