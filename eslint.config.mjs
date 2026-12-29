import js from '@eslint/js';
import next from '@next/eslint-plugin-next';
import hooks from 'eslint-plugin-react-hooks';
import ts from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(
  globalIgnores(['.next/**', 'next-env.d.ts', '.factory/**', '.claude/**',
    'test-results/**', 'playwright-report/**', 'coverage/**', 'out/**']),
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: ts.configs.recommended,
  },
  {
    files: ['app/**/*.{ts,tsx}'],
    extends: [next.configs['core-web-vitals'], hooks.configs.flat.recommended],
  },
);
