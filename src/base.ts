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
import { monoRepoLibraryCodeOverride } from './overrides/library-code-config';
import { routerPathParamFileOverride } from './overrides/router-path-param-file-config';
import { storyBookOverride } from './overrides/storybook-config';
import { testFileOverride } from './overrides/test-file-config';
import { envConfig, categoryConfig, optionsConfig } from './util/base-options';

export const base: OxlintConfig = {
  categories: categoryConfig,
  env: envConfig,
  options: optionsConfig,
  ignorePatterns: ['**/route-tree.gen.ts', '**/.content-collections/**'],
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
  overrides: [
    configFileOverride,
    monoRepoLibraryCodeOverride,
    routerPathParamFileOverride,
    storyBookOverride,
    testFileOverride,
  ],
};
