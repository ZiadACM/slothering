// Makes every document in finished/ from docs/FACTS.md. Run: node build.cjs
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, LevelFormat, HeadingLevel, Footer } = require('docx');

const out = path.join(__dirname, 'finished');
const facts = {};
for (const line of fs.readFileSync(path.join(__dirname, 'docs/FACTS.md'), 'utf8').split(/\r?\n/)) {
  const cells = line.split('|').map(c => c.trim());
  if (cells.length === 5) facts[cells[1]] = cells[2];
}
const f = name => {
  if (!facts[name]) throw new Error(`"${name}" is not in docs/FACTS.md`);
  return facts[name];
};
const known = name => f(name) !== 'NEEDED';

const GREEN = '1F5A44', GREY = 'B8C7BF', WIDTH = 9026;
const none = { style: BorderStyle.NONE, size: 0, color: 'auto' };
const line = { style: BorderStyle.SINGLE, size: 4, color: GREY };
const p = (text, options = {}) => new Paragraph({ spacing: { after: 160, line: 300 }, ...options, children: [new TextRun({ text, ...options.run })] });
const h = text => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
const bullet = text => p(text, { numbering: { reference: 'dots', level: 0 }, spacing: { after: 80, line: 290 } });
const cell = (width, child, borders) => new TableCell({ width: { size: width, type: WidthType.DXA }, borders: { top: none, left: none, right: none, bottom: line, ...borders }, margins: { top: 110, bottom: 110, left: 60, right: 60 }, children: [child] });
const table = (widths, rows) => new Table({ width: { size: WIDTH, type: WidthType.DXA }, columnWidths: widths, rows });
const tight = { spacing: { after: 0 } };
const roomy = { spacing: { before: 60, after: 60 } };
const blanks = labels => table([3900, 5126], labels.map(label => new TableRow({ cantSplit: true, children: [cell(3900, p(label, roomy)), cell(5126, p('', roomy))] })));
const contact = () => `${f('Email')}${known('Phone') ? ` or ${f('Phone')}` : ''}`;

function make(name, title, children) {
  const heading = (size, before, after) => ({ run: { font: 'Calibri', size, bold: true, color: GREEN }, paragraph: { spacing: { before, after }, keepNext: true } });
  return new Document({
    title: `${f('Business')}: ${name}`, creator: f('Business'),
    styles: { default: { document: { run: { font: 'Calibri', size: 23 } }, title: heading(48, 0, 280), heading1: heading(28, 300, 120) } },
    numbering: { config: [{ reference: 'dots', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 260 } } } }] }] },
    sections: [{
      properties: { page: { margin: { top: 1200, bottom: 1100, left: 1440, right: 1440 } } },
      footers: { default: new Footer({ children: [p(`${f('Business')}, ${f('Area')}. ${contact()}`, { alignment: AlignmentType.CENTER, run: { size: 19, color: '55655D' } })] }) },
      children: [new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(title)] }), ...children],
    }],
  });
}

const documents = {
  'Welcome letter': make('Welcome letter', `Welcome to ${f('Business')}`, [
    p('Hello,'),
    p(`Thank you for asking me to walk your dog. I’m ${f('Walker')}, and I walk dogs in ${f('Area')}, ${f('Days')}, ${f('Hours')}. It is just me, so your dog sees the same face every time.`),
    p(`Some dogs love company and some would rather have a person to themselves, so you can choose a solo walk or a small group. A group is never more than ${f('Most dogs in a group')} dogs.`),
    h('What happens next'),
    bullet('We meet. I come to you, say hello to your dog, and we talk about what they like and what worries them.'),
    bullet('You fill in the booking form. It tells me about your dog, your vet and how to get in.'),
    bullet('We pick a day for the first walk.'),
    h('What I need from you'),
    bullet('A collar with a tag, and a lead that fits well.'),
    bullet('Honesty about anything tricky, such as other dogs, traffic or food. It won’t put me off. It helps me keep your dog safe.'),
    p(`Any questions, write to me at ${contact()}.`, { spacing: { before: 240, after: 240 } }),
    p('See you both soon,'), p('Nell and the pack', { run: { bold: true } }),
  ]),
  'Price list': make('Price list', 'What a walk costs', [
    table([6826, 2200], ['Solo walk, 30 minutes', 'Solo walk, 60 minutes', 'Group walk, 60 minutes', 'Extra dog, same home', 'Five group walks in one week'].map(name =>
      new TableRow({ children: [cell(6826, p(name, { ...tight, run: { size: 27 } })), cell(2200, p(f(name), { ...tight, alignment: AlignmentType.RIGHT, run: { size: 27, bold: true } }))] }))),
    p('Five group walks in one week is 10% less than booking them one at a time.', { spacing: { before: 240, after: 160 } }),
    h('Good to know'),
    bullet(`Walks are ${f('Days')}, ${f('Hours')}.`),
    bullet(`A group is never more than ${f('Most dogs in a group')} dogs.`),
    bullet(`Plans change. Tell me at least ${f('Notice to cancel')} before and there is nothing to pay.`),
    h('To book'), p(`Write to ${contact()}.`),
  ]),
  'Booking form': make('Booking form', 'Booking form', [
    p(`Fill this in and send it to ${contact()}, or hand it to me when we meet.`),
    h('You'), blanks(['Your name', 'Address', 'Phone', 'Email', 'Someone else I can call']),
    h('Your dog'), blanks(['Name', 'Breed and age', 'Health problems or medicine', 'Allergies', 'Scared of, or not good with', 'May be let off the lead? (yes or no)', 'May have treats? (yes or no)']),
    h('Your vet'), blanks(['Vet’s name and town', 'Vet’s phone']),
    new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun('Getting in')] }),
    blanks(['How I get in (key or someone home)', 'Where the lead is kept']),
    p('Please tell me any door or alarm code in person. Don’t write it here.', { spacing: { before: 160, after: 120 } }),
    h('The walks'), blanks(['Solo or group', '30 or 60 minutes', 'Days', 'First walk on']),
    h('Terms'),
    bullet(`Cancel at least ${f('Notice to cancel')} before a walk and it is free. After that, the walk is charged in full.`),
    bullet(`A group walk has no more than ${f('Most dogs in a group')} dogs.`),
    bullet('Your dog stays on the lead unless you said yes to off-lead above.'),
    bullet('If your dog is hurt or ill, I call you first. If I can’t reach you, I take them to a vet, and you pay the vet’s bill.'),
    bullet('In dangerous weather I may shorten or cancel a walk. A walk I cancel is free.'),
    h('Agreed'), blanks(['Signed', 'Date']),
  ]),
};

(async () => {
  fs.mkdirSync(out, { recursive: true });
  for (const [name, document] of Object.entries(documents)) fs.writeFileSync(path.join(out, `${name}.docx`), await Packer.toBuffer(document));
  execFileSync('soffice', ['--headless', '--convert-to', 'pdf', '--outdir', out, ...Object.keys(documents).map(n => path.join(out, `${n}.docx`))], { stdio: 'ignore' });
  console.log(`Made ${Object.keys(documents).length} documents in finished/`);
})();
