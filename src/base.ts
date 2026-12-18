import type { OxlintConfig } from 'oxlint';

import { eslintDummyRuleMap } from './native/eslint-config';
import { importDummyRuleMap } from './native/import-config';
import { jsdocDummyRuleMap } from './native/jsdoc-config';
import { jsxA11yDummyRuleMap } from './native/jsx-a11y-config';
import { nodeDummyRuleMap } from './native/node-config';
import { oxcDummyRuleMap } from './native/oxc-config';
import { promiseDummyRuleMap } from './native/promise-config';
import { reactDummyRuleMap } from './native/react-config';
import { reactPerfDummyRuleMap2 } from './native/react-perf-config';
import { typeScriptDummyRuleMap } from './native/typescript-config';
import { unicornDummyRuleMap } from './native/unicorn-config';
import { configFileOverride } from './overrides/config-file-config';
import { testFileOverride } from './overrides/test-file-config';
import { envConfig, categoryConfig, optionsConfig } from './util/base-options';

export const base = {
  categories: categoryConfig,
  env: envConfig,
  options: optionsConfig,
  ignorePatterns: [
    '.agent/**',
    '.agents/**',
    '.claude/**',
    '.opencode/**',
    '.pi/**',

    'build/**',
    'dist/**',
    '.output/**',
    '.tanstack/**',
    '.tanstack-start/**',

    'pnpm-lock.yaml',

    '**/.content-collections/**',

    '**/project.inlang/**',

    '**/route-tree.gen.ts',
  ],
  plugins: [
    'eslint',
    'import',
    'jsdoc',
    'jsx-a11y',
    'node',
    'oxc',
    'promise',
    'react',
    'react-perf',
    'typescript',
    'unicorn',
  ],
  rules: {
    ...eslintDummyRuleMap,
    ...importDummyRuleMap,
    ...jsdocDummyRuleMap,
    ...jsxA11yDummyRuleMap,
    ...nodeDummyRuleMap,
    ...oxcDummyRuleMap,
    ...promiseDummyRuleMap,
    ...reactDummyRuleMap,
    ...reactPerfDummyRuleMap2,
    ...typeScriptDummyRuleMap,
    ...unicornDummyRuleMap,
  },
  overrides: [configFileOverride, testFileOverride],
} as const satisfies OxlintConfig;
