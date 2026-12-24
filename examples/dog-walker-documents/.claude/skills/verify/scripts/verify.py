"""Opens the finished files, not the source, and checks them against docs/FACTS.md."""
import re, subprocess, sys
from pathlib import Path

root = Path(__file__).resolve().parents[4]
out = root / 'finished'
facts = {}
for line in (root / 'docs/FACTS.md').read_text(encoding='utf-8').splitlines():
    cells = [c.strip() for c in line.strip('|').split('|')]
    if line.startswith('| ') and len(cells) == 3 and cells[0] != 'Fact':
        facts[cells[0]] = cells[1]

# What each finished document has to say. Prices and times are looked up in the fact sheet.
MUST = {
    'Welcome letter': (1, ['Walker', 'Area', 'Email', 'Days', 'Hours', 'Most dogs in a group'], ['What happens next']),
    'Price list': (1, ['Solo walk, 30 minutes', 'Solo walk, 60 minutes', 'Group walk, 60 minutes', 'Extra dog, same home',
                       'Five group walks in one week', 'Notice to cancel', 'Email'], []),
    'Booking form': (2, ['Notice to cancel', 'Most dogs in a group', 'Email'], ['Your dog', 'Your vet', 'Terms', 'Signed', 'Date']),
}
failed = 0

def check(name, problems):
    global failed
    failed += bool(problems)
    print(('FAIL  ' if problems else 'PASS  ') + name + ''.join(f'\n      {p}' for p in problems))

def run(*command):
    done = subprocess.run(command, capture_output=True, text=True, encoding='utf-8')
    return done.stdout if done.returncode == 0 else ''

for name, (pages, needs, words) in MUST.items():
    pdf, word = out / f'{name}.pdf', out / f'{name}.docx'
    text = {'PDF': run('pdftotext', '-layout', pdf, '-'), 'Word file': run('pandoc', '-t', 'plain', '--wrap=none', word)}
    unreadable = [f'the {kind} is missing or does not open' for kind, t in text.items() if not t.strip()]
    check(f'{name}: both files open', unreadable)
    if unreadable:
        continue
    text = {kind: re.sub(r'\s+', ' ', t) for kind, t in text.items()}
    check(f'{name}: has every fact and section', [f'{w!r} is not in the {kind}' for kind, t in text.items()
          for w in [facts[n] for n in needs] + words if w not in t])
    known = set(facts.values())
    check(f'{name}: no price that is not on the fact sheet', [f'{p} in the {kind}' for kind, t in text.items()
          for p in sorted(set(re.findall(r'£\d+(?:\.\d+)?', t))) if p not in known])
    check(f'{name}: nothing unfinished', [f'{m!r} in the {kind}' for kind, t in text.items()
          for m in re.findall(r'NEEDED|TODO|TBC|lorem|undefined|\[[^\]]{2,}\]', t, re.I)])
    check(f'{name}: written the way Nell likes', [f'{m!r} in the {kind}' for kind, t in text.items()
          for m in re.findall(r'!|\bservices?\b|\bpets?\b', t, re.I)]
          + [f'no "Nell and the pack" in the {kind}' for kind, t in text.items() if name == 'Welcome letter' and 'Nell and the pack' not in t])
    count = int((re.search(r'Pages:\s+(\d+)', run('pdfinfo', pdf)) or [0, 0])[1])
    check(f'{name}: fits on {pages} page{"s" * (pages > 1)}', [] if count == pages else [f'it has {count}'])

pence = {k: round(float(v[1:]) * 100) for k, v in facts.items() if v.startswith('£')}
check('the five-walk price really is 10% off', [] if pence['Five group walks in one week'] == pence['Group walk, 60 minutes'] * 5 * 9 // 10 else ['the sum does not match'])
for name in [n for n, v in facts.items() if v == 'NEEDED']:
    print(f'NEEDS YOU  {name} is not known yet, so the documents leave it out')
print(f'\n{failed} FAILED' if failed else '\nAll checks passed')
sys.exit(bool(failed))
