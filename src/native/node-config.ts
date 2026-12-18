import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for Node configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodeCorrectnessDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Nursery Rule Map for Node configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodeNurseryDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Pedantic Rule Map for Node configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodePedanticDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Perf Rule Map for Node configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const nodePerformanceDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Restriction Rule Map for Node configured - Off By Default with customizations
 */
export const nodeRestrictionDummyRuleMap: DummyRuleMap = {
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
} as const;

/**
 * All Style Rule Map for Node configured - Off By Default with customizations
 */
export const nodeStyleDummyRuleMap: DummyRuleMap = {
  // node/handle-callback-err, promise/no-callback-in-promise, promise/no-promise-in-callback, promise/prefer-await-to-callbacks
  'node/callback-return': ['off'],
  // node/no-exports-assign
  'node/exports-style': ['off'],
  // import/no-dynamic-require, node/no-mixed-requires, node/no-new-require, typescript/no-require-imports
  'node/global-require': ['off'],
  // import/no-dynamic-require, node/global-require, node/no-new-require, typescript/no-require-imports
  'node/no-mixed-requires': ['off'],
  'node/no-sync': ['off'],
} as const;

/**
 * All Suspicious Rule Map for Node configured - Error By Default with customizations
 */
export const nodeSuspiciousDummyRuleMap: DummyRuleMap = {
  // node/exports-style
  'node/no-exports-assign': ['error'],
} as const;

/**
 * Rule Map for Node
 */
export const nodeDummyRuleMap: DummyRuleMap = {
  ...nodeCorrectnessDummyRuleMap,
  ...nodePedanticDummyRuleMap,
  ...nodePerformanceDummyRuleMap,
  ...nodeRestrictionDummyRuleMap,
  ...nodeStyleDummyRuleMap,
  ...nodeSuspiciousDummyRuleMap,
} as const;
