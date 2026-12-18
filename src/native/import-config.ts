import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for Import configured - Error By Default with customizations
 */
export const importCorrectnessDummyRuleMap: DummyRuleMap = {
  'import/default': ['error'],
  'import/namespace': ['error'],
} as const;

/**
 * All Nursery Rule Map for Import configured - Off By Default with customizations
 */
export const importNurseryDummyRuleMap: DummyRuleMap = {
  'import/export': ['off'],
  'import/named': ['off'],
} as const;

/**
 * All Pedantic Rule Map for Import configured - Off By Default with customizations
 */
export const importPedanticDummyRuleMap: DummyRuleMap = {
  // eslint/max-classes-per-file, eslint/max-lines, eslint/max-lines-per-function, eslint/max-params, eslint/max-statements, vitest/max-expects
  'import/max-dependencies': ['off'],
} as const;

/**
 * All Perf Rule Map for Import configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const importPerformanceDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Restriction Rule Map for Import configured - Off By Default with customizations
 */
export const importRestrictionDummyRuleMap: DummyRuleMap = {
  'import/extensions': ['off'],
  // import/no-commonjs, typescript/no-require-imports, typescript/no-var-requires, unicorn/prefer-module
  'import/no-amd': ['error'],
  // import/no-amd, typescript/no-require-imports, typescript/no-var-requires, unicorn/prefer-module
  'import/no-commonjs': ['error'],
  // import/no-self-import
  'import/no-cycle': ['error'],
  // import/no-named-export, import/prefer-default-export
  'import/no-default-export': ['error'],
  // node/global-require, node/no-mixed-requires, node/no-new-require, typescript/no-require-imports
  'import/no-dynamic-require': ['error'],
  // eslint/no-restricted-imports, import/no-absolute-path, import/no-nodejs-modules, import/no-webpack-loader-syntax
  'import/no-relative-parent-imports': ['error'],
  // eslint/no-restricted-imports, import/no-absolute-path, import/no-nodejs-modules, import/no-relative-parent-imports
  'import/no-webpack-loader-syntax': ['error'],
  // typescript/no-useless-empty-export
  'import/unambiguous': ['error'],
} as const;

/**
 * All Style Rule Map for Import configured - Off By Default with customizations
 */
export const importStyleDummyRuleMap: DummyRuleMap = {
  // typescript/consistent-type-exports, typescript/consistent-type-imports, typescript/no-import-type-side-effects
  'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
  // import/group-exports
  'import/exports-last': ['off'],
  // eslint/sort-imports, import/newline-after-import
  'import/first': ['error'],
  // import/exports-last
  'import/group-exports': ['off'],
  // eslint/sort-imports, import/first
  'import/newline-after-import': ['error'],
  // unicorn/no-anonymous-default-export
  'import/no-anonymous-default-export': ['error'],
  // eslint/no-duplicate-imports
  'import/no-duplicates': ['error'],
  'import/no-mutable-exports': ['error'],
  // import/no-named-as-default, import/no-named-as-default-member
  'import/no-named-default': ['error'],
  // import/no-default-export, import/prefer-default-export
  'import/no-named-export': ['off'],
  // unicorn/import-style
  'import/no-namespace': ['off'],
  // eslint/no-restricted-imports, import/no-absolute-path, import/no-relative-parent-imports, import/no-webpack-loader-syntax, unicorn/prefer-node-protocol
  'import/no-nodejs-modules': ['off'],
  // import/no-default-export, import/no-named-export
  'import/prefer-default-export': ['off'],
} as const;

/**
 * All Suspicious Rule Map for Import configured - Error By Default with customizations
 */
export const importSuspiciousDummyRuleMap: DummyRuleMap = {
  // eslint/no-restricted-imports, import/no-nodejs-modules, import/no-relative-parent-imports, import/no-webpack-loader-syntax
  'import/no-absolute-path': ['error'],
  // unicorn/require-module-attributes, unicorn/require-module-specifiers
  'import/no-empty-named-blocks': ['error'],
  // import/no-named-as-default-member, import/no-named-default
  'import/no-named-as-default': ['error'],
  // import/no-named-as-default, import/no-named-default
  'import/no-named-as-default-member': ['error'],
  // import/no-cycle
  'import/no-self-import': ['error'],
  'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
} as const;

/**
 * Rule Map for Import
 */
export const importDummyRuleMap: DummyRuleMap = {
  ...importCorrectnessDummyRuleMap,
  ...importPedanticDummyRuleMap,
  ...importPerformanceDummyRuleMap,
  ...importRestrictionDummyRuleMap,
  ...importStyleDummyRuleMap,
  ...importSuspiciousDummyRuleMap,
} as const;
