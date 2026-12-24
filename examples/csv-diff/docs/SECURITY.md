# Security

## What we protect

The files people compare. They may hold names or prices. The tool only reads them, keeps nothing, and sends nothing over the internet.

## Secrets

None.

## Claude must ask first

- Publishing a new version. `.github/workflows/publish.yml` sends it to the public package site.
- Adding a new package
- Changing the `--json` output or the Python functions, because other people's programs depend on them

## Known gaps

Noticed while setting up. This is not a full security review.

- **Repeated keys lose rows without a warning.** If two rows have the same `id`, only the last one is compared, so a real change can be missed (`load_csv` in `csv_diff/__init__.py`).
- **A file with headings but no rows crashes the tool** (`compare` in `csv_diff/__init__.py`).
- **A `--key` that does not exist shows a long technical error** instead of a clear message.
- **`--extra` uses Python format text.** Do not pass it text from people you do not trust.

## If something goes wrong

If a bad version was published, tell the owner first. They can withdraw it on the package site.

## Assumptions

- People run this on their own computer, on their own files.
