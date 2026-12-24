# Design

## Feel

Plain and exact. In practice: a one-line summary first, then the details, and nothing decorative.

## Look

- The summary comes first: `1 row changed, 1 row added, 1 row removed`.
- Details follow in the same order, indented by two spaces. Changes look like `age: "4" => "5"`.
- One is "row", more are "rows". `--singular` and `--plural` change these words.
- Exit code 0 means it ran, even when differences were found. 2 means the command was typed wrongly.

## Wording

Say what is wrong and name the thing. Example: "File 'missing.csv' does not exist."

## How it is built

`csv_diff/cli.py` reads the command. `csv_diff/__init__.py` does the rest: `load_csv` or `load_json` reads a file, `compare` finds the differences, and `human_text` writes them out.

## Keep it this way

- Other programs read the `--json` output and call `load_csv` and `compare`. Do not rename anything in either.
- When columns differ, the added and removed columns are left out of the row changes on purpose. The README promises this.

## Assumptions

- The current output layout stays as it is.
