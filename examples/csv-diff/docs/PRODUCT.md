# Product

A command that compares two versions of a spreadsheet file (CSV, TSV or JSON) and says what changed. It is for people who receive an updated list regularly, such as members or prices, and need to see the differences without reading every row. It can also be used from Python.

## Must always work

1. `csv-diff old.csv new.csv --key=id` lists every changed, added and removed row, with the old and new values.
2. Two matching files give no output.
3. `--json` gives the same answer in a form other programs can read.
4. Files split by commas, tabs or semicolons are recognised without being told.

## Must never happen

- A real change is missed, or a change is reported that did not happen.
- The files being compared are changed.

## Not part of this

Editing or merging files, a graphical window, and reading Excel's own `.xlsx` files. Do not add these unless asked.

## Words we use

- **Key**: the column that identifies a row, such as `id`. Without one, a changed row shows up as one removed and one added.

## Assumptions

- Files are small enough to fit in memory.
