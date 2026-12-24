"""Runs the real csv-diff command on small files whose right answers were worked out by hand."""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
VENV_PYTHONS = [ROOT / ".venv/bin/python", ROOT / ".venv/Scripts/python.exe"]
PYTHON = next((str(p) for p in VENV_PYTHONS if p.exists()), sys.executable)
# Put this folder first, so we never test another installed copy by mistake.
ENV = {**os.environ, "PYTHONPATH": str(ROOT), "PYTHONDONTWRITEBYTECODE": "1"}
START = "from csv_diff.cli import cli; cli(prog_name='csv-diff')"

BEFORE = "id,name,age\n1,Cleo,4\n2,Pancakes,2\n4,Rex,9\n"
AFTER = "id,name,age\n1,Cleo,5\n3,Bailey,1\n4,Rex,9\n"

EXPECTED_TEXT = """\
1 row changed, 1 row added, 1 row removed

1 row changed

  id: 1
    age: "4" => "5"

1 row added

  id: 3
  name: Bailey
  age: 1

1 row removed

  id: 2
  name: Pancakes
  age: 2
"""

EXPECTED_DATA = {
    "added": [{"id": "3", "name": "Bailey", "age": "1"}],
    "removed": [{"id": "2", "name": "Pancakes", "age": "2"}],
    "changed": [{"key": "1", "changes": {"age": ["4", "5"]}}],
    "columns_added": [],
    "columns_removed": [],
}


def save(name, text):
    Path(name).write_text(text, encoding="utf8", newline="")
    return name


def run(*args):
    return subprocess.run(
        [PYTHON, "-c", START, *args], env=ENV, capture_output=True, text=True, timeout=30
    )


def diff(before, after, *options):
    result = run(save("before", before), save("after", after), "--key=id", *options)
    same(result.returncode, 0, "exit code", result.stderr)
    return result.stdout


def same(got, expected, what="result", extra=""):
    if got != expected:
        raise AssertionError(f"{what}: expected {expected!r}\n      but got {got!r}\n{extra[-500:]}".rstrip())


def spots_changes():
    same(diff(BEFORE, AFTER).strip(), EXPECTED_TEXT.strip())


def same_file():
    same(diff(BEFORE, BEFORE).strip(), "")


def json_output():
    same(json.loads(diff(BEFORE, AFTER, "--json")), EXPECTED_DATA)


def other_formats():
    for separator in ("\t", ";"):
        result = diff(BEFORE.replace(",", separator), AFTER.replace(",", separator), "--json")
        same(json.loads(result), EXPECTED_DATA, f"files separated by {separator!r}")
    before = '[{"id": 1, "age": 4}, {"id": 2, "age": 2}]'
    after = '[{"id": 1, "age": 5}, {"id": 2, "age": 2}]'
    result = json.loads(diff(before, after, "--format=json", "--json"))
    same(result["changed"], [{"key": 1, "changes": {"age": [4, 5]}}], "JSON files")


def columns():
    result = json.loads(diff("id,name\n1,Cleo\n", "id,age\n1,4\n", "--json"))
    same((result["columns_added"], result["columns_removed"]), (["age"], ["name"]))


def files_untouched():
    diff(BEFORE, AFTER)
    same((Path("before").read_text(), Path("after").read_text()), (BEFORE, AFTER))


def missing_file():
    result = run("before", "not-here.csv", "--key=id")
    same(result.returncode, 2, "exit code")
    same("'not-here.csv' does not exist" in result.stderr, True, "a clear message")


def from_python():
    save("before", BEFORE)
    save("after", AFTER)
    code = (
        "import json; from csv_diff import load_csv, compare; "
        "print(json.dumps(compare(load_csv(open('before'), key='id'), load_csv(open('after'), key='id'))))"
    )
    result = subprocess.run([PYTHON, "-c", code], env=ENV, capture_output=True, text=True, timeout=30)
    same(json.loads(result.stdout or "null"), EXPECTED_DATA, extra=result.stderr)


def repeated_ids():
    result = run(save("before", "id,age\n1,4\n1,7\n"), save("after", "id,age\n1,5\n1,7\n"), "--key=id")
    refused = result.returncode != 0 and "Traceback" not in result.stderr
    same(bool(result.stdout.strip()) or refused, True, "the change is reported, or the tool clearly refuses")


def empty_list():
    result = json.loads(diff("id,age\n1,4\n", "id,age\n", "--json"))
    same(result["removed"], [{"id": "1", "age": "4"}])


CHECKS = [
    ("finds changed, added and removed rows, and leaves out the rest", spots_changes),
    ("says nothing when the files match", same_file),
    ("--json gives the same answer as data", json_output),
    ("reads tab, semicolon and JSON files", other_formats),
    ("reports added and removed columns", columns),
    ("never changes the files it reads", files_untouched),
    ("a missing file gets a clear message", missing_file),
    ("works when used from Python", from_python),
]

# Bugs the owner knows about and has not asked to fix. They do not fail the check.
# Once one is fixed, move it up to CHECKS.
KNOWN = [
    ("rows that share an id are not lost", repeated_ids),
    ("a file with headings but no rows works", empty_list),
]


def problem(check):
    try:
        check()
    except Exception as err:
        return str(err) or type(err).__name__


def main():
    failed = 0
    with tempfile.TemporaryDirectory(prefix="csv-diff-verify-") as folder:
        os.chdir(folder)
        for name, check in CHECKS:
            why = problem(check)
            failed += bool(why)
            print(f"FAIL  {name}\n      {why}" if why else f"PASS  {name}")
        for name, check in KNOWN:
            if problem(check):
                print(f"KNOWN BUG  {name}")
            else:
                failed += 1
                print(f"FAIL  {name}\n      This bug looks fixed. Move this check from KNOWN to CHECKS.")
        os.chdir(ROOT)
    print(f"\n{failed} FAILED" if failed else "\nAll checks passed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
