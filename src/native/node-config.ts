import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for Node configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodeCorrectnessDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for Node configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodeNurseryDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for Node configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodePedanticDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for Node configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodePerfDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for Node configured - Off By Default with customizations
 */
export const nodeRestrictionDummyRuleMap = {
  // node/callback-return, promise/no-callback-in-promise, promise/no-promise-in-callback, promise/prefer-await-to-callbacks
  'node/handle-callback-err': ['off'],
  // import/no-dynamic-require, node/global-require, node/no-mixed-requires, typescript/no-require-imports
  'node/no-new-require': ['error'],
  // unicorn/prefer-import-meta-properties
  'node/no-path-concat': ['error'],
  // unicorn/no-process-exit
  'node/no-process-env': ['error'],
  // unicorn/prefer-top-level-await
  'node/no-top-level-await': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for Node configured - Off By Default with customizations
 */
export const nodeStyleDummyRuleMap = {
  // node/handle-callback-err, promise/no-callback-in-promise, promise/no-promise-in-callback, promise/prefer-await-to-callbacks
  'node/callback-return': ['off'],
  // node/no-exports-assign
  'node/exports-style': ['off'],
  // import/no-dynamic-require, node/no-mixed-requires, node/no-new-require, typescript/no-require-imports
  'node/global-require': ['off'],
  // import/no-dynamic-require, node/global-require, node/no-new-require, typescript/no-require-imports
  'node/no-mixed-requires': ['off'],
  'node/no-sync': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for Node configured - Error By Default with customizations
 */
export const nodeSuspiciousDummyRuleMap = {
  // node/exports-style
  'node/no-exports-assign': ['error'],
} as const satisfies DummyRuleMap;

/**
 * Rule Map for Node
 */
export const nodeRuleMap = {
  ...nodeCorrectnessDummyRuleMap,
  ...nodePedanticDummyRuleMap,
  ...nodePerfDummyRuleMap,
  ...nodeRestrictionDummyRuleMap,
  ...nodeStyleDummyRuleMap,
  ...nodeSuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
