// The sums. Everything is whole pence, because decimals lose pennies.

// "12.50" becomes 1250. Anything that is not a clear amount becomes null.
function toPence(text) {
  const match = /^£?(\d{1,6})(?:\.(\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const pence = Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
  return pence > 0 ? pence : null;
}

function pounds(pence) {
  return `£${Math.floor(pence / 100)}.${String(pence % 100).padStart(2, '0')}`;
}

// True only for a list this app could have saved itself.
function isList(data) {
  const people = data?.people;
  const known = name => people.includes(name);
  return Array.isArray(people) && people.every(n => typeof n === 'string') && new Set(people).size === people.length
    && Array.isArray(data.costs) && data.costs.every(c => c
      && typeof c.what === 'string' && Number.isInteger(c.pence) && c.pence > 0 && known(c.payer)
      && Array.isArray(c.sharers) && c.sharers.length > 0 && c.sharers.every(known) && new Set(c.sharers).size === c.sharers.length);
}

// How far each person is up (paid more than their share) or down.
function balances(people, costs) {
  const total = Object.fromEntries(people.map(name => [name, 0]));
  for (const cost of costs) {
    total[cost.payer] += cost.pence;
    const each = Math.floor(cost.pence / cost.sharers.length);
    const spare = cost.pence % cost.sharers.length;
    cost.sharers.forEach((name, i) => { total[name] -= each + (i < spare ? 1 : 0); });
  }
  return total;
}

// Who should pay whom. The person who is most down pays the person who is most up,
// again and again, until everyone is level.
function whoPaysWhom(people, costs) {
  const left = balances(people, costs);
  const payments = [];
  for (;;) {
    const from = people.reduce((a, b) => (left[b] < left[a] ? b : a));
    const to = people.reduce((a, b) => (left[b] > left[a] ? b : a));
    const pence = Math.min(-left[from], left[to]);
    if (pence <= 0) return payments;
    left[from] += pence;
    left[to] -= pence;
    payments.push({ from, to, pence });
  }
}
