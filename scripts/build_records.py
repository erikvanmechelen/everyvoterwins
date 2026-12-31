#!/usr/bin/env python3
"""Validate records/ and write the static search index used by /records/."""

from __future__ import annotations

import csv
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RECORDS = ROOT / "records"
DATA = ROOT / "data"
PUBLIC_CSV = RECORDS / "files" / "municipal_rosters_public.csv"

KINDS = {
    "statute",
    "court order",
    "court filing",
    "township/city resolution",
    "meeting packet",
    "county letter",
    "SOS publication",
    "data inventory",
    "news report",
}
TIERS = {
    "Statute says",
    "Documented record",
    "Erik's account",
    "Open question",
}
REQUIRED = [
    "id",
    "title",
    "kind",
    "date",
    "county",
    "municipality",
    "evidence_tier",
    "official_source_url",
    "summary",
    "tags",
    "added_on",
]
PUBLIC_COLUMNS = [
    "county",
    "municipality",
    "type",
    "Mail-ballot only (2024)",
    "precincts_2024",
    "official_2024_county_status",
    "roster_status",
    "status_2024_detail",
    "status_2026_detail",
    "sources",
    "evidence_tier",
    "fips",
    "in_person_signatures_2024",
    "total_voters_2024",
]
FORBIDDEN_COLUMNS = {
    "campaign_priority",
    "campaign_stage",
    "last_contact",
    "next_meeting_date",
    "local_champion",
    "notes",
}


def fail(message: str) -> None:
    print(f"records build failed: {message}", file=sys.stderr)
    raise SystemExit(1)


def parse_front_matter(text: str, path: Path) -> tuple[dict, str]:
    if not text.startswith("---\n"):
        fail(f"{path.relative_to(ROOT)} is missing YAML front matter")
    end = text.find("\n---\n", 4)
    if end < 0:
        fail(f"{path.relative_to(ROOT)} has unclosed YAML front matter")
    raw = text[4:end]
    body = text[end + 5 :].strip()
    meta: dict = {}
    for line in raw.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        if ":" not in line:
            fail(f"{path.relative_to(ROOT)} has a front-matter line without a colon: {line}")
        key, value = line.split(":", 1)
        key = key.strip()
        value = value.strip()
        if value.startswith("[") and value.endswith("]"):
            inner = value[1:-1].strip()
            meta[key] = [part.strip().strip("'\"") for part in inner.split(",") if part.strip()]
        elif (value.startswith('"') and value.endswith('"')) or (
            value.startswith("'") and value.endswith("'")
        ):
            meta[key] = value[1:-1]
        else:
            meta[key] = value
    return meta, body


def extract_pdf(path: Path) -> str:
    if not shutil.which("pdftotext"):
        return ""
    try:
        result = subprocess.run(
            ["pdftotext", "-layout", str(path), "-"],
            check=False,
            capture_output=True,
            text=True,
        )
    except OSError:
        return ""
    if result.returncode != 0:
        return ""
    return re.sub(r"[ \t]+", " ", result.stdout).strip()


def year_of(date: str) -> str:
    match = re.match(r"^(\d{4})", date)
    return match.group(1) if match else "current"


def load_records() -> list[dict]:
    records = []
    seen = set()
    paths = sorted(
        p
        for p in RECORDS.rglob("*.md")
        if p.name not in {"README.md", "_template.md"} and not p.name.startswith("_")
    )
    if not paths:
        fail("no record Markdown files found under records/")
    for path in paths:
        meta, body = parse_front_matter(path.read_text(encoding="utf-8"), path)
        missing = [field for field in REQUIRED if field not in meta or meta[field] in ("", None)]
        # county and municipality may be blank for statewide records
        missing = [field for field in missing if field not in {"county", "municipality"}]
        if "county" not in meta or "municipality" not in meta:
            missing.extend([field for field in ("county", "municipality") if field not in meta])
        if missing:
            fail(f"{path.relative_to(ROOT)} is missing required fields: {', '.join(missing)}")
        if meta["kind"] not in KINDS:
            fail(
                f"{path.relative_to(ROOT)} has unknown kind '{meta['kind']}'. "
                f"Use one of: {', '.join(sorted(KINDS))}"
            )
        if meta["evidence_tier"] not in TIERS:
            fail(
                f"{path.relative_to(ROOT)} has unknown evidence_tier '{meta['evidence_tier']}'. "
                f"Use one of: {', '.join(sorted(TIERS))}"
            )
        if meta["id"] in seen:
            fail(f"duplicate record id '{meta['id']}'")
        seen.add(meta["id"])
        if not str(meta["official_source_url"]).startswith(("http://", "https://", "records/", "documents/")):
            fail(f"{path.relative_to(ROOT)} official_source_url must be a URL or a local records/ path")
        tags = meta["tags"] if isinstance(meta["tags"], list) else [meta["tags"]]
        local_copy = meta.get("local_copy", "")
        extracted = ""
        if local_copy:
            local_path = ROOT / local_copy
            if not local_path.exists():
                fail(f"{path.relative_to(ROOT)} local_copy not found: {local_copy}")
            if local_path.suffix.lower() == ".pdf":
                extracted = extract_pdf(local_path)
            elif local_path.suffix.lower() in {".txt", ".md", ".csv"}:
                extracted = local_path.read_text(encoding="utf-8", errors="replace")
        text = "\n\n".join(part for part in (body, extracted) if part)
        records.append(
            {
                "id": meta["id"],
                "title": meta["title"],
                "kind": meta["kind"],
                "date": meta["date"],
                "year": year_of(str(meta["date"])),
                "county": meta.get("county", ""),
                "municipality": meta.get("municipality", ""),
                "evidence_tier": meta["evidence_tier"],
                "official_source_url": meta["official_source_url"],
                "local_copy": local_copy,
                "summary": meta["summary"],
                "tags": tags,
                "contributed_by": meta.get("contributed_by", ""),
                "added_on": meta["added_on"],
                "body": body,
                "text": text,
                "source_path": str(path.relative_to(ROOT)),
            }
        )
    return records


def load_municipalities() -> list[dict]:
    if not PUBLIC_CSV.exists():
        return []
    with PUBLIC_CSV.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames is None:
            fail("municipal roster CSV has no header")
        extra_forbidden = FORBIDDEN_COLUMNS.intersection(reader.fieldnames)
        if extra_forbidden:
            fail(
                "municipal roster CSV still contains private campaign columns: "
                + ", ".join(sorted(extra_forbidden))
            )
        missing = [col for col in PUBLIC_COLUMNS if col not in reader.fieldnames]
        if missing:
            fail("municipal roster CSV is missing public columns: " + ", ".join(missing))
        rows = []
        for row in reader:
            rows.append({col: row.get(col, "") for col in PUBLIC_COLUMNS})
        return rows


def main() -> None:
    records = load_records()
    municipalities = load_municipalities()
    years = sorted({record["year"] for record in records})
    payload = {
        "generated_from": "records/",
        "counts": {
            "records": len(records),
            "municipalities": len({row["municipality"] + "|" + row["county"] for row in municipalities})
            if municipalities
            else len({record["municipality"] for record in records if record["municipality"]}),
            "counties": len({row["county"] for row in municipalities})
            if municipalities
            else len({record["county"] for record in records if record["county"]}),
            "kinds": len({record["kind"] for record in records}),
        },
        "years": [
            {"year": year, "count": sum(1 for record in records if record["year"] == year)}
            for year in years
        ],
        "records": records,
    }
    DATA.mkdir(exist_ok=True)
    (DATA / "records-index.json").write_text(json.dumps(payload, indent=2), encoding="utf-8")
    (DATA / "municipalities.json").write_text(
        json.dumps({"columns": PUBLIC_COLUMNS, "rows": municipalities}, indent=2),
        encoding="utf-8",
    )
    print(
        f"indexed {payload['counts']['records']} records, "
        f"{payload['counts']['municipalities']} municipalities, "
        f"{payload['counts']['counties']} counties, "
        f"{payload['counts']['kinds']} kinds"
    )


if __name__ == "__main__":
    main()
