# How to add a record

This is the short path. You do not need to edit the search page.

## 1. Save the file

Put a PDF or text copy in `records/files/` if you have one. A local copy is optional. The official source link is required.

## 2. Copy the template

Copy `records/_template.md` to a new file, for example `records/my-town-resolution.md`.

## 3. Fill in the fields

Open the new file and replace the template values.

- `id`: short and unique, with hyphens, no spaces
- `kind`: one of the kinds listed in `records/README.md`
- `date`: `YYYY-MM-DD`, or `current` for a living statute page
- `evidence_tier`: Statute says, Documented record, Erik's account, or Open question
- `official_source_url`: the government, court, township, or publisher original
- `local_copy`: optional path such as `records/files/my-town-resolution.pdf`
- body: the text people should be able to search

Keep claims inside the evidence tier. A name in a record only means it was written there.

## 4. Check the build

```bash
python3 scripts/build_records.py
```

If a required field is missing, or a kind or tier is unknown, the script stops and says which file to fix.

Then preview:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/records/`.

## 5. Commit, or send it in

Commit the new Markdown file, any local copy, and the rebuilt `data/records-index.json`.

If you would rather not use git, open a [Submit a primary document](https://github.com/erikvanmechelen/everyvoterwins/issues/new?template=submit-primary-document.yml) issue and attach or link the original.
