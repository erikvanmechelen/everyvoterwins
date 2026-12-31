# Every Voter Wins

The next era of auditable, citizen-owned elections.

**V1 draft for Erik's review.** DNS for `everyvoterwins.projectminnesota.com` should wait until that review is done.

This repository is the Version 1 static hub for [everyvoterwins.projectminnesota.com](https://everyvoterwins.projectminnesota.com). It teaches from primary documents and real Minnesota cases, and it is built so later editions can add all 87 counties, the documentary, and a homeschool civics course without changing the architecture.

## What V1 includes

- A mobile-first casefile site: Why now, The Standard, legal and electronic gaps, three local cases, a primary-evidence library, and local action.
- Data modules in `js/data/` for `gaps`, `cases`, `documents`, `actions`, and the verified 2024 inventory counts.
- Evidence-tier badges on claims: `Statute says`, `Documented record`, `Erik's account`, and `Open question`.
- GitHub Issue templates for a local case and a primary document.

The Records Reviewer lives at `/records/`. After adding or editing a record, rebuild the search index:

```bash
python3 scripts/build_records.py
```

## Local preview

```bash
python3 scripts/build_records.py
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## GitHub Pages and DNS

DNS, one line: create a CNAME record `everyvoterwins` → `erikvanmechelen.github.io`.

GitHub Pages settings:

1. Open the repository on GitHub: `erikvanmechelen/everyvoterwins`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**. The workflow in `.github/workflows/pages.yml` publishes the repository root on every push to `main`.
4. Under **Custom domain**, enter `everyvoterwins.projectminnesota.com` and save. The `CNAME` file in this repository already contains that hostname.
5. After DNS resolves, enable **Enforce HTTPS**.

Until the custom domain is live, the same site is available at `https://erikvanmechelen.github.io/everyvoterwins/`.

## Add a record

See [docs/adding-records.md](docs/adding-records.md). Copy `records/_template.md`, fill in the fields, run `python3 scripts/build_records.py`, and commit. Or open a primary-document issue.

## Add a town or a document

- [Submit a local case](https://github.com/erikvanmechelen/everyvoterwins/issues/new?template=submit-local-case.yml)
- [Submit a primary document](https://github.com/erikvanmechelen/everyvoterwins/issues/new?template=submit-primary-document.yml)

## Evidence rules

Claims stay inside four tiers. Electronic systems are discussed as visibility and verification questions. The site does not claim who has access to e-pollbooks or tabulators, and it does not accuse any named person or vendor of breaking the law.

V1 holds private memos off the public pages. Oak Grove uses the court order and public reporting. Linwood's November 2026 paper-roster use stays an open question until a public record confirms it.
