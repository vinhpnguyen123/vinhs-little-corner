import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

test('keeps the private package and Node runtime aligned with the lockfile', () => {
  const read = (file: string) => JSON.parse(readFileSync(file, 'utf8'));
  const pkg = read('package.json');
  const locked = read('package-lock.json').packages[''];
  expect(pkg.private).toBe(true);
  expect(pkg.engines.node).toBe(readFileSync('.nvmrc', 'utf8').trim() + '.x');
  expect(locked.dependencies).toEqual(pkg.dependencies);
  expect(locked.devDependencies).toEqual(pkg.devDependencies);
});

test('temporary M1 unit probe', () => { expect(1).toBe(2); });
