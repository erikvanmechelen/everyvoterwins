# Records

Each record is one Markdown file with YAML front matter. The build script reads this folder, checks the fields, and writes `data/records-index.json`.

Start from `_template.md`. The plain-language steps are in [`docs/adding-records.md`](../docs/adding-records.md).

Required fields: `id`, `title`, `kind`, `date`, `county`, `municipality`, `evidence_tier`, `official_source_url`, `summary`, `tags`, `added_on`.

`county` and `municipality` may be blank for a statewide record. `local_copy` and `contributed_by` are optional.

Allowed kinds: statute, court order, court filing, township/city resolution, meeting packet, county letter, SOS publication, data inventory, news report.

Allowed evidence tiers: Statute says, Documented record, Erik's account, Open question.
