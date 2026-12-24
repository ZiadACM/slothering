// Starts the real app on throwaway data and uses it in a real browser.
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.resolve(__dirname, '../../../..');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'todo-verify-'));
let app, browser, failed = 0;

async function check(name, fn) {
    try {
        await fn();
        console.log(`PASS  ${name}`);
    } catch (err) {
        failed++;
        console.log(`FAIL  ${name}\n      ${err.message.split('\n').slice(0, 4).join('\n      ')}`);
    }
}

function same(actual, expected) {
    const a = JSON.stringify(actual), e = JSON.stringify(expected);
    if (a !== e) throw new Error(`expected ${e} but got ${a}`);
}

// Look again and again for up to 5 seconds, because the screen updates after the click.
async function soon(read, expected) {
    const end = Date.now() + 5000;
    while (Date.now() < end && JSON.stringify(await read()) !== JSON.stringify(expected)) {
        await new Promise(r => setTimeout(r, 50));
    }
    same(await read(), expected);
}

function startApp() {
    return new Promise((resolve, reject) => {
        const env = { ...process.env, SQLITE_DB_LOCATION: path.join(temp, 'todo.db') };
        delete env.MYSQL_HOST; // never touch a real database
        const child = spawn(process.execPath, ['--require', path.join(__dirname, 'random-port.cjs'), 'src/index.js'], { cwd: root, env });
        let output = '';
        const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`the app did not start in 15 seconds\n${output}`)); }, 15000);
        const read = data => {
            output += data;
            const port = output.match(/VERIFY_PORT=(\d+)/);
            if (port) { clearTimeout(timer); resolve({ child, url: `http://localhost:${port[1]}` }); }
        };
        child.stdout.on('data', read);
        child.stderr.on('data', read);
        child.on('exit', code => { clearTimeout(timer); reject(new Error(`the app stopped with code ${code}\n${output}`)); });
    });
}

function stopApp() {
    return new Promise(resolve => {
        if (!app || app.child.exitCode !== null || app.child.signalCode) return resolve();
        const timer = setTimeout(() => app.child.kill('SIGKILL'), 5000);
        app.child.once('exit', () => { clearTimeout(timer); resolve(); });
        app.child.kill();
    });
}

async function main() {
    const { chromium } = require('playwright');
    app = await startApp();
    browser = await chromium.launch();
    const page = await browser.newPage();
    page.setDefaultTimeout(5000);
    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));
    // Stay on this computer: the only outside request is a font.
    await page.route(url => url.hostname !== 'localhost', route => route.abort());

    const names = () => page.locator('.item .name').allInnerTexts();
    const ticked = () => page.locator('.item.completed .name').allInnerTexts();
    const item = name => page.locator('.item', { hasText: name });
    const add = async name => {
        await page.getByPlaceholder('New Item').fill(name);
        await page.getByRole('button', { name: 'Add Item' }).click();
    };

    await check('an empty list says so', async () => {
        await page.goto(app.url);
        await page.getByText('No items yet! Add one above!').waitFor();
    });
    await check('adding items shows them, in order', async () => {
        await add('Buy milk');
        await soon(names, ['Buy milk']);
        await add('Call Grandma');
        await soon(names, ['Buy milk', 'Call Grandma']);
        await add('Water plants');
        await soon(names, ['Buy milk', 'Call Grandma', 'Water plants']);
    });
    await check('ticking an item marks only that one as done', async () => {
        await item('Call Grandma').getByLabel('Mark item as complete').click();
        await soon(ticked, ['Call Grandma']);
    });
    await check('deleting an item removes only that one', async () => {
        await item('Buy milk').getByLabel('Remove Item').click();
        await soon(names, ['Call Grandma', 'Water plants']);
    });
    await check('the list and the ticks survive a restart', async () => {
        await stopApp();
        app = await startApp();
        await page.goto(app.url);
        await soon(names, ['Call Grandma', 'Water plants']);
        await soon(ticked, ['Call Grandma']);
    });
    await check('an item can be un-ticked, and that is saved', async () => {
        await item('Call Grandma').getByLabel('Mark item as incomplete').click();
        await soon(ticked, []);
        await page.reload();
        await soon(names, ['Call Grandma', 'Water plants']);
        await soon(ticked, []);
    });
    await check('code typed as an item is shown as plain text', async () => {
        await add('<img src=x onerror=alert(1)>');
        await soon(async () => (await names()).at(-1), '<img src=x onerror=alert(1)>');
    });
    await check('no errors on the page', () => same(pageErrors, []));
}

main()
    .catch(err => { failed++; console.log(`FAIL  could not run the check\n      ${err.message}`); })
    .finally(async () => {
        if (browser) await browser.close();
        await stopApp();
        fs.rmSync(temp, { recursive: true, force: true });
        console.log(failed ? `\n${failed} FAILED` : '\nAll checks passed');
        process.exitCode = failed ? 1 : 0;
    });
