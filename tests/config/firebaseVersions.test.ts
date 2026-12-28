import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

interface Lockfile {
  packages: Record<string, { version?: string; dependencies?: Record<string, string> }>;
}

const lockfile = JSON.parse(readFileSync('package-lock.json', 'utf8')) as Lockfile;

describe('package-lock.json', () => {
  // Regression test for #47: Firebase services register themselves in the @firebase/app
  // registry, so a second (or outdated) copy breaks getAuth() and leaves /host blank.
  it('installs only the @firebase/app version required by firebase', () => {
    const required = lockfile.packages['node_modules/firebase']?.dependencies?.['@firebase/app'];
    const installed = Object.entries(lockfile.packages)
      .filter(([path]) => path.endsWith('node_modules/@firebase/app'))
      .map(([path, { version }]) => ({ path, version }));

    expect(required).toBeDefined();
    expect(
      installed,
      `Fix: npm install @firebase/app@${required} && npm uninstall @firebase/app`,
    ).toEqual([{ path: 'node_modules/@firebase/app', version: required }]);
  });
});
