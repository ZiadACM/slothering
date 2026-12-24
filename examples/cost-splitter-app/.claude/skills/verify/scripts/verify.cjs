// Opens the real page in a real browser and uses it like a person would.
const path = require('path');
const { pathToFileURL } = require('url');
const root = path.resolve(__dirname, '../../../..');
const page0 = pathToFileURL(path.join(root, 'index.html')).href;
let failed = 0, page, context, copy;
const errors = [];

async function check(name, fn) {
  try { await fn(); console.log(`PASS  ${name}`); }
  catch (e) { failed++; console.log(`FAIL  ${name}\n      ${e.message.replace(/\x1b\[\d+m/g, '').split('\n').slice(0, 3).join('\n      ')}`); }
}
function same(got, want) {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`expected ${JSON.stringify(want)} but got ${JSON.stringify(got)}`);
}
const costs = () => page.locator('[data-cost] .what').allInnerTexts();
const debts = () => page.locator('[data-debt] .say').allInnerTexts();
async function add(what, amount, payer, sharers) {
  await page.getByLabel('What was it?').fill(what);
  await page.getByLabel('How much?').fill(amount);
  await page.getByLabel('Who paid?').selectOption(payer);
  if (sharers) for (const box of await page.locator('[name=share]').all()) await box.setChecked(sharers.includes(await box.inputValue()));
  await page.getByRole('button', { name: 'Add cost' }).click();
}
async function load(file, yes) {
  if (yes !== undefined) page.once('dialog', d => (yes ? d.accept() : d.dismiss()));
  await page.locator('input[type=file]').setInputFiles(file);
}
async function fresh(...names) {
  await page.goto(page0);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByLabel('Names').fill(names.join(', '));
  await page.getByRole('button', { name: 'Start' }).click();
}

const checks = [
  ['the app opens and asks who lives here', async () => { await page.goto(page0); await page.getByLabel('Names').waitFor(); }],
  ['a new cost shows at the top', async () => {
    await fresh('Ana', 'Ben', 'Cy');
    await add('Pizza', '10', 'Ana'); await add('Soap', '3.50', 'Ben');
    same(await costs(), ['Soap', 'Pizza']);
  }],
  ['wrong amounts are refused with a clear message', async () => {
    for (const bad of ['', 'abc', '0', '-5', '1.234']) {
      await add('Bad', bad, 'Ana');
      same(await page.getByRole('alert').innerText(), 'Type an amount, such as 12.50.');
    }
    same(await costs(), ['Soap', 'Pizza']);
  }],
  ['costs are still there after closing and opening', async () => {
    await page.close(); page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
    await page.goto(page0); same(await costs(), ['Soap', 'Pizza']);
  }],
  ['debts are right to the penny', async () => {
    await fresh('Ana', 'Ben', 'Cy');
    await add('Pizza', '10', 'Ana'); // 3.34 + 3.33 + 3.33
    same(await debts(), ['Ben owes Ana £3.33', 'Cy owes Ana £3.33']);
  }],
  ['a cost can be shared by only some people', async () => {
    await fresh('Ana', 'Ben', 'Cy');
    await add('Taxi', '9', 'Ana', ['Ben', 'Cy']); await add('Film', '5', 'Ben', ['Cy']);
    // Ben is down 4.50 and up 5.00. Cy is down 9.50. Ana is up 9.00.
    same(await debts(), ['Cy owes Ana £9.00', 'Cy owes Ben £0.50']);
  }],
  ['debts cancel out into fewer payments', async () => {
    await fresh('Ana', 'Ben', 'Cy');
    await add('One', '6', 'Ana', ['Ben']); await add('Two', '6', 'Ben', ['Cy']);
    same(await debts(), ['Cy owes Ana £6.00']);
  }],
  ['no penny goes missing over many costs', async () => {
    await fresh('Ana', 'Ben', 'Cy');
    for (const [amount, payer] of [['0.01', 'Ana'], ['0.02', 'Ben'], ['99.99', 'Cy'], ['7.77', 'Ana'], ['1234.56', 'Ben']]) await add('x', amount, payer);
    // Shares: Ana 1+1+3333+259+41152=44746p, Ben 0+1+3333+259+41152=44745p, Cy 0+0+3333+259+41152=44744p.
    // Paid: Ana 778p, Ben 123458p, Cy 9999p.
    same(await debts(), ['Ana owes Ben £439.68', 'Cy owes Ben £347.45']);
  }],
  ['paying back clears the debt and shows in the list', async () => {
    await fresh('Ana', 'Ben', 'Cy');
    await add('Pizza', '10', 'Ana');
    await page.getByRole('button', { name: 'Mark as paid: Ben to Ana' }).click();
    same(await debts(), ['Cy owes Ana £3.33']);
    same(await costs(), ['Ben paid Ana back', 'Pizza']);
    await page.getByRole('button', { name: 'Mark as paid: Cy to Ana' }).click();
    await page.getByText('Everyone is level.').waitFor();
  }],
  ['remove takes away only that one, and undo puts it back in place', async () => {
    await fresh('Ana', 'Ben');
    await add('One', '1', 'Ana'); await add('Two', '2', 'Ana'); await add('Three', '4', 'Ben');
    await page.getByRole('button', { name: 'Remove Two' }).click();
    same(await costs(), ['Three', 'One']); same(await debts(), ['Ana owes Ben £1.50']);
    await page.getByRole('button', { name: 'Undo' }).click();
    same(await costs(), ['Three', 'Two', 'One']); same(await debts(), ['Ana owes Ben £0.50']);
    await page.reload(); same(await costs(), ['Three', 'Two', 'One']);
  }],
  ['a saved copy can be loaded again and everything matches', async () => {
    await fresh('Ana', 'Ben');
    await add('Rent', '900.01', 'Ana'); await add('Milk', '1.20', 'Ben');
    const before = [await costs(), await debts()];
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a copy' }).click()]);
    copy = await file.path();
    await fresh('Someone', 'Else');
    await load(copy, true);
    await page.locator('[data-cost]').first().waitFor();
    same([await costs(), await debts()], before);
  }],
  ['loading asks first, and saying no changes nothing', async () => {
    await fresh('Ana', 'Ben'); await add('Keep me', '1', 'Ana');
    await load(copy, false);
    same(await costs(), ['Keep me']);
  }],
  ['a wrong file changes nothing', async () => {
    for (const bad of ['not a list', '{}', '{"people":["A","B"],"costs":[{"what":"x","pence":1.5,"payer":"A","sharers":["A"]}]}', '{"people":["A","B"],"costs":[{"what":"x","pence":100,"payer":"Zed","sharers":["A"]}]}']) {
      await fresh('Ana', 'Ben'); await add('Keep me', '1', 'Ana');
      await load({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from(bad) });
      same(await page.getByRole('alert').innerText(), 'That file is not a copy from Even. Nothing was changed.');
      same(await costs(), ['Keep me']);
    }
  }],
  ['damaged saved data is kept, not wiped', async () => {
    await fresh('Ana', 'Ben');
    await page.evaluate(() => localStorage.setItem('even', '{"people":["Ana"'));
    await page.reload();
    await page.getByText('Your saved list could not be read.').waitFor();
    same(await page.evaluate(() => localStorage.getItem('even-damaged')), '{"people":["Ana"');
  }],
  ['a double click pays back one debt, not two', async () => {
    await fresh('Ana', 'Ben', 'Cy'); await add('Pizza', '9', 'Ana');
    await page.locator('[data-debt] button').first().dblclick();
    same(await debts(), ['Cy owes Ana £3.00']);
  }],
  ['two open windows do not wipe each other', async () => {
    await fresh('Ana', 'Ben');
    const other = await context.newPage(); await other.goto(page0);
    await add('From the first', '1', 'Ana');
    await other.getByText('From the first').waitFor();
    await other.close();
  }],
  ['text typed as code stays text, and long text fits the screen', async () => {
    await fresh('<img src=x onerror=alert(1)>', 'Maximiliana-Alexandrina-Konstantinopolous');
    await add('W'.repeat(80), '999999.99', '<img src=x onerror=alert(1)>');
    same(await page.locator('main img').count(), 0);
    same(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }],
];

(async () => {
  const browser = await require('playwright').chromium.launch();
  try {
    context = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
    context.setDefaultTimeout(1500);
    page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
    for (const [name, fn] of checks) await check(name, fn);
    await check('no errors on the page', () => same(errors, []));
  } finally { await browser.close(); }
})().catch(e => { failed++; console.log('FAIL  could not run the check\n      ' + e.message); })
  .finally(() => { console.log(failed ? `\n${failed} FAILED` : '\nAll checks passed'); process.exitCode = failed ? 1 : 0; });
