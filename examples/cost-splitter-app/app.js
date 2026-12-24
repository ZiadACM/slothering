const KEY = 'even';
const app = document.getElementById('app');
let message = '';
let removed = null;
let state = load();

function load() {
  const saved = localStorage.getItem(KEY);
  const list = readList(saved);
  if (list) return list;
  if (saved) {
    localStorage.setItem(KEY + '-damaged', saved);
    message = 'Your saved list could not be read. It was kept, and you can start a new one or load a copy.';
  }
  return { people: [], costs: [] };
}

function readList(text) {
  try {
    const data = JSON.parse(text);
    return isList(data) ? data : null;
  } catch {
    return null;
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

// Builds a piece of the page. Text always goes in as text, so nothing typed can run as code.
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
    else if (value === true) node.setAttribute(name, '');
    else if (value !== false && value != null) node.setAttribute(name, value);
  }
  node.append(...children);
  return node;
}

function field(label, control) {
  return el('label', { class: 'field' }, el('span', {}, label), control);
}

function alertLine() {
  return message ? el('p', { role: 'alert', class: 'alert' }, message) : '';
}

function start(event) {
  event.preventDefault();
  const names = [...new Set(new FormData(event.target).get('names').split(',').map(n => n.trim()).filter(Boolean))];
  if (names.length < 2 || names.length > 8) {
    message = 'Type 2 to 8 different names, with a comma between them.';
    return keepTyping(event.target);
  }
  state.people = names;
  message = '';
  save();
  draw();
}

function addCost(event) {
  event.preventDefault();
  const form = new FormData(event.target);
  const pence = toPence(form.get('amount'));
  const sharers = form.getAll('share');
  if (!pence) message = 'Type an amount, such as 12.50.';
  else if (!sharers.length) message = 'Tick at least one person to share it.';
  else {
    return record({ what: form.get('what').trim() || 'Something', pence, payer: form.get('payer'), sharers });
  }
  keepTyping(event.target);
}

function record(cost) {
  state.costs.unshift(cost);
  message = '';
  removed = null;
  save();
  draw();
}

// A payment back is a cost paid by one person for the other.
// The second click of a double click is ignored by the buttons, because the next line has moved under the pointer.
function payBack({ from, to, pence }) {
  record({ what: `${from} paid ${to} back`, pence, payer: from, sharers: [to], back: true });
}

function remove(index) {
  removed = { index, cost: state.costs.splice(index, 1)[0] };
  save();
  draw();
}

function undo() {
  state.costs.splice(removed.index, 0, removed.cost);
  removed = null;
  save();
  draw();
}

function saveCopy() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
  el('a', { href: url, download: `even-${new Date().toISOString().slice(0, 10)}.json` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function loadCopy(event) {
  const list = readList(await event.target.files[0].text());
  message = '';
  if (!list) message = 'That file is not a copy from Even. Nothing was changed.';
  else if (!state.people.length || confirm('Replace the list on this screen with the copy?')) {
    state = list;
    removed = null;
    save();
  }
  draw();
}

// Shows the message without clearing what was typed.
function keepTyping(form) {
  form.querySelector('[role=alert]')?.remove();
  form.append(alertLine());
}

function setup() {
  return el('section', { class: 'sheet' },
    el('h1', {}, 'Who shares the costs?'),
    el('form', { onsubmit: start },
      field('Names', el('input', { name: 'names', placeholder: 'Ana, Ben, Cy', autocomplete: 'off' })),
      el('button', { class: 'main' }, 'Start'),
      alertLine()),
    el('div', { class: 'copies' }, loadButton()));
}

function loadButton() {
  return el('label', { class: 'button' }, 'Load a copy', el('input', { type: 'file', accept: '.json,application/json', onchange: loadCopy }));
}

function debtLines() {
  const payments = whoPaysWhom(state.people, state.costs);
  if (!payments.length) return el('p', { class: 'level' }, state.costs.length ? 'Everyone is level.' : 'No costs yet.');
  return el('ul', { class: 'debts' }, ...payments.map(({ from, to, pence }) =>
    el('li', { 'data-debt': true },
      el('p', { class: 'say' }, `${from} owes ${to} ${pounds(pence)}`),
      el('button', { 'aria-label': `Mark as paid: ${from} to ${to}`, onclick: event => event.detail < 2 && payBack({ from, to, pence }) }, 'Mark as paid'))));
}

function costForm() {
  return el('form', { onsubmit: addCost },
    el('h2', {}, 'Add a cost'),
    field('What was it?', el('input', { name: 'what', maxlength: 80, autocomplete: 'off' })),
    el('div', { class: 'pair' },
      field('How much?', el('input', { name: 'amount', inputmode: 'decimal', placeholder: '12.50', autocomplete: 'off' })),
      field('Who paid?', el('select', { name: 'payer' }, ...state.people.map(n => el('option', {}, n))))),
    el('fieldset', {}, el('legend', {}, 'Shared by'),
      ...state.people.map(n => el('label', { class: 'tick' }, el('input', { type: 'checkbox', name: 'share', value: n, checked: true }), n))),
    el('button', { class: 'main' }, 'Add cost'));
}

function costLine(cost, index) {
  const everyone = cost.sharers.length === state.people.length;
  return el('li', { 'data-cost': true },
    el('div', {},
      el('p', { class: 'what' }, cost.what),
      cost.back ? '' : el('p', { class: 'who' }, `${cost.payer} paid, shared by ${everyone ? 'everyone' : cost.sharers.join(', ')}`)),
    el('p', { class: 'amount' }, pounds(cost.pence)),
    el('button', { class: 'quiet', 'aria-label': `Remove ${cost.what}`, onclick: event => event.detail < 2 && remove(index) }, 'Remove'));
}

function draw() {
  if (!state.people.length) return app.replaceChildren(setup());
  app.replaceChildren(
    el('section', { class: 'answer' }, el('h1', {}, 'Who owes whom'), debtLines()),
    el('section', { class: 'sheet' }, costForm()),
    el('section', { class: 'sheet' },
      el('h2', {}, 'Costs'),
      removed ? el('p', { class: 'undo', role: 'status' }, `Removed ${removed.cost.what}.`, el('button', { onclick: undo }, 'Undo')) : '',
      el('ul', { class: 'costs' }, ...state.costs.map(costLine)),
      alertLine(),
      el('div', { class: 'copies' }, el('button', { onclick: saveCopy }, 'Save a copy'), loadButton())));
}

// A second window changed the list. Show that version, so an old one never overwrites it.
addEventListener('storage', event => {
  if (event.key !== KEY) return;
  state = load();
  removed = null;
  draw();
});

draw();
