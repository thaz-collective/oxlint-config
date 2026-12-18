import type { DummyRuleMap, OxlintOverride } from 'oxlint';

import { vitestDummyRuleMap } from '#src/native/vitest-config';

/**
 * Rule Map for test files
 */
export const testFileDummyRuleMap: DummyRuleMap = {
  ...vitestDummyRuleMap,

  'eslint/no-empty-pattern': ['off'],

  'import/no-default-export': ['off'],

  'promise/avoid-new': ['off'],

  'typescript/no-unsafe-argument': ['off'],
  'typescript/no-unsafe-assignment': ['off'],

  'unicorn/consistent-function-scoping': ['off'],
  'unicorn/no-useless-undefined': ['off'],
} as const;

export const testFileOverride: OxlintOverride = {
  plugins: ['vitest'],

  files: ['**/test/**/*.test.{ts,tsx}', '**/test/**/*.test-d.ts'],

  rules: testFileDummyRuleMap,
} as const;
