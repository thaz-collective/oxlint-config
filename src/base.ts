import type { OxlintConfig } from 'oxlint';

import { eslintRuleMap } from './native/eslint-config';
import { importRuleMap } from './native/import-config';
import { jsdocRuleMap } from './native/jsdoc-config';
import { jsxA11yRuleMap } from './native/jsx-a11y-config';
import { nodeRuleMap } from './native/node-config';
import { oxcRuleMap } from './native/oxc-config';
import { promiseRuleMap } from './native/promise-config';
import { reactRuleMap } from './native/react-config';
import { reactPerfRuleMap } from './native/react-perf-config';
import { typeScriptRuleMap } from './native/typescript-config';
import { unicornRuleMap } from './native/unicorn-config';
import { configFileOverride } from './overrides/config-file-config';
import { monoRepoLibraryCodeOverride } from './overrides/library-code-config';
import { routerPathParamFileOverride } from './overrides/router-path-param-file-config';
import { storyBookOverride } from './overrides/storybook-config';
import { testFileOverride } from './overrides/test-file-config';
import { envConfig, categoryConfig } from './util/base-options';

export const base: OxlintConfig = {
  categories: categoryConfig,
  env: envConfig,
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
    ...eslintRuleMap,
    ...importRuleMap,
    ...jsdocRuleMap,
    ...jsxA11yRuleMap,
    ...nodeRuleMap,
    ...oxcRuleMap,
    ...promiseRuleMap,
    ...reactRuleMap,
    ...reactPerfRuleMap,
    ...typeScriptRuleMap,
    ...unicornRuleMap,
  },
  overrides: [
    configFileOverride,
    monoRepoLibraryCodeOverride,
    routerPathParamFileOverride,
    storyBookOverride,
    testFileOverride,
  ],
};
