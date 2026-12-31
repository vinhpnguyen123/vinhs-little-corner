import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const names = ['DECISIONS', 'CONTENT_MODEL', 'DESIGN_SYSTEM', 'MASCOT_SPEC', 'ASSET_AND_FACT_CHECKLIST'];
const read = (name: string) => readFileSync(`docs/${name}.md`, 'utf8');
const firstCell = (line: string) => line.trim().replace(/^\|/, '').split('|')[0].replace(/[*_`]/g, '').trim();
// First cell of each body row of the tables headed `header`. Only rows inside a
// table count: a blank line, a code fence or a four-space indent ends it.
// Up to three spaces, a missing outer pipe and inline emphasis still render.
const rowKeys = (markdown: string, header: string) => {
  const lines = markdown.replace(/^ {0,3}(```|~~~)[\s\S]*?^ {0,3}\1/gm, '').split('\n');
  const keys: string[] = [];
  let inTable = false;
  lines.forEach((line, i) => {
    if (!line.includes('|') || /^(?: {4}| {0,3}\t)/.test(line)) inTable = false;
    else if (inTable) keys.push(firstCell(line));
    else inTable = /^[\s|:-]*-[\s|:-]*$/.test(line) && firstCell(lines[i - 1] ?? '') === header;
  });
  return keys;
};
// Telephone links and international numbers (+ or 00 prefix) take any grouping.
// Domestic ones need a three-group shape, optionally after a leading 1. Dotted
// versions (one- or two-digit major) and compact calendar dates are not numbers.
const phone =
  /\btel:\/*\s*\(?\+?\d|(?:\+|(?<![\w.:-])00[\s.-]?)\d(?:[\s.()-]{0,3}\d){7,14}|(?<![\w-])(?![1-9]\d?\.\d+\.\d+(?!\.?\d))(?!(?:19|20)\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?![\w-]))(?:1[\s.-])?\(?\d{2,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}(?![\w-])/i;
// Typographic dashes and spaces read as their plain forms.
const hasPhone = (text: string) => phone.test(text.normalize('NFKC').replace(/[\u2010-\u2015\u2212]/g, '-'));
const hasEmail = (text: string) => /[\w.%+-]+@[\w.-]+\.[a-z]{2,}/i.test(text);

// Synthetic numbers only.
test.each([
  '+1-202-555-0100',
  '1-202-555-0100',
  '1.202.555.0100',
  'tel:0033199000000',
  '202\u2011555\u20110100',
  '+1 (202) 555-0100',
  '+12025550100',
  '+44 20 7946 0958',
  '+33 1 99 00 00 00',
  '(202) 555-0100',
  '202.555.0100',
  '2025550100',
  '00 33 1 99 00 00 00',
  '0033199000000',
  '+1 202 - 555 - 0100',
  '202-555-0100',
  '202 555 0100',
  '+1 202 555 0100',
])('the phone pattern matches %s', (number) => {
  expect(hasPhone(`Call ${number} now`)).toBe(true);
});

test('the email pattern matches a synthetic address', () => {
  expect(hasEmail('Write user@example.invalid now')).toBe(true);
});

test.each(['2026-12-29', '20261229', 'Node 24.13.0', 'Node 24.100.101', 'version 24.100.101', 'React 19.100.101', 'M4–M5'])('the phone pattern ignores %s', (text) => {
  expect(hasPhone(`Recorded ${text} here`)).toBe(false);
});

// Assert on booleans so a failure names the file without echoing its contents.
const files = [...names, 'QA_AND_ACCESSIBILITY', 'ANIMATION_SPEC', 'IMPLEMENTATION_PLAN']
  .map((name) => `docs/${name}.md`)
  .concat('TASKS.md');
test.each(files)('%s exists, is nonempty and holds no contact details', (file) => {
  const text = readFileSync(file, 'utf8');
  expect(text.trim() !== '', `${file} is empty`).toBe(true);
  expect(hasEmail(text), `${file} holds an email address`).toBe(false);
  expect(hasPhone(text), `${file} holds a phone number`).toBe(false);
});

test('every journey has its milestone, steps, checks, evidence and failure cases', () => {
  const sections = read('QA_AND_ACCESSIBILITY').split(/^## /m).filter((section) => section.startsWith('Journey: '));
  const journeys = sections.map((section) => section.slice('Journey: '.length, section.indexOf('\n'))).join();
  expect(journeys === 'Recruiter,Privacy,Reader,Dialog,Readiness,Recovery,Art and facts,Release', 'docs/QA_AND_ACCESSIBILITY.md journeys are wrong').toBe(true);
  const labels = ['Milestone', 'Steps', 'Automated (Planned)', 'Manual (Planned)', 'Evidence', 'Failure cases'];
  const complete = sections.every((section) => labels.every((label) => section.includes(`- **${label}:**`)));
  expect(complete, 'docs/QA_AND_ACCESSIBILITY.md has a journey with a missing field').toBe(true);
});

test.each([
  ['IMPLEMENTATION_PLAN', 'Milestone', 'M1,M2,M3,M4,M5,M6'],
  ['ANIMATION_SPEC', 'Task', 'Critical fonts,Decoded hero image,Initial Nori art,Hydration'],
  ['ANIMATION_SPEC', 'Deadline', 'Second 4,Second 5,Second 6'],
])('%s has the expected %s rows', (name, header, expected) => {
  expect(rowKeys(read(name), header).join() === expected, `docs/${name}.md ${header} rows are wrong`).toBe(true);
});

test('each readiness task times out at 4 seconds', () => {
  const timed = read('ANIMATION_SPEC').match(/\| 4 seconds after entry \|$/gm)?.length === 4;
  expect(timed, 'docs/ANIMATION_SPEC.md task timeouts are wrong').toBe(true);
});

test.each(['CONTENT_MODEL', 'MASCOT_SPEC'])('%s lists the five beats in order', (name) => {
  const ordered = rowKeys(read(name), 'Beat').join() === 'Spark,Question,Build,Result,Lesson';
  expect(ordered, `docs/${name}.md beats are missing or out of order`).toBe(true);
});

test.each([
  ['after a blank line', '\n| G4 |'],
  ['as indented code', '\n    | G4 |'],
  ['indented under the table', '    | G4 |'],
  ['in a code fence', '```\n| ID |\n| --- |\n| G4 |\n```'],
])('a row %s is not a table row', (_, detached) => {
  expect(rowKeys(`| ID |\n| --- |\n  | G3 |\n${detached}\n`, 'ID')).toEqual(['G3']);
});

test('the content model defaults to pending', () => {
  expect(read('CONTENT_MODEL').includes('The default is pending.'), 'docs/CONTENT_MODEL.md lacks the pending default').toBe(true);
});

test('each discrepancy ID has exactly one checklist row', () => {
  const exact = rowKeys(read('ASSET_AND_FACT_CHECKLIST'), 'ID').join() === 'T1,T2,T3,G1,G2,G3,G4';
  expect(exact, 'docs/ASSET_AND_FACT_CHECKLIST.md discrepancy rows are wrong').toBe(true);
});
