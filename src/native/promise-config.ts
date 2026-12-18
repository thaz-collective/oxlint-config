import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for Promise configured - Error By Default with customizations
 */
export const promiseCorrectnessDummyRuleMap: DummyRuleMap = {
  // node/callback-return, node/handle-callback-err, promise/no-promise-in-callback, promise/prefer-await-to-callbacks
  'promise/no-callback-in-promise': ['error'],
  // promise/spec-only, promise/valid-params
  'promise/no-new-statics': ['error'],
  // promise/no-new-statics, promise/spec-only
  'promise/valid-params': ['error'],
} as const;

/**
 * All Nursery Rule Map for Promise configured - Off By Default with customizations
 */
export const promiseNurseryDummyRuleMap: DummyRuleMap = {
  // eslint/no-unsafe-finally
  'promise/no-return-in-finally': ['off'],
} as const;

/**
 * All Pedantic Rule Map for Promise configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const promisePedanticDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Perf Rule Map for Promise configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const promisePerformanceDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Restriction Rule Map for Promise configured - Off By Default with customizations
 */
export const promiseRestrictionDummyRuleMap: DummyRuleMap = {
  // oxc/no-async-endpoint-handlers, typescript/no-floating-promises, typescript/no-misused-promises
  'promise/catch-or-return': ['error'],
  // promise/no-new-statics, promise/valid-params
  'promise/spec-only': ['error'],
} as const;

/**
 * All Style Rule Map for Promise configured - Off By Default with customizations
 */
export const promiseStyleDummyRuleMap: DummyRuleMap = {
  'promise/avoid-new': ['error'],
  // promise/prefer-await-to-then, promise/prefer-catch
  'promise/no-nesting': ['error'],
  // unicorn/no-useless-promise-resolve-reject
  'promise/no-return-wrap': ['error'],
  // react/jsx-handler-names, unicorn/catch-error-name
  'promise/param-names': ['error'],
  // node/callback-return, node/handle-callback-err, oxc/no-async-await, promise/no-callback-in-promise, promise/no-promise-in-callback, promise/prefer-await-to-then
  'promise/prefer-await-to-callbacks': ['error'],
  // oxc/no-async-await, promise/no-nesting, promise/prefer-await-to-callbacks, promise/prefer-catch
  'promise/prefer-await-to-then': ['error', { strict: true }],
  // promise/no-nesting, promise/prefer-await-to-then
  'promise/prefer-catch': ['error'],
} as const;

/**
 * All Suspicious Rule Map for Promise configured - Error By Default with customizations
 */
export const promiseSuspiciousDummyRuleMap: DummyRuleMap = {
  // eslint/array-callback-return, eslint/getter-return, typescript/consistent-return
  'promise/always-return': ['error'],
  // eslint/no-async-promise-executor, eslint/no-promise-executor-return
  'promise/no-multiple-resolved': ['error'],
  // node/callback-return, node/handle-callback-err, promise/no-callback-in-promise, promise/prefer-await-to-callbacks
  'promise/no-promise-in-callback': ['error'],
} as const;

/**
 * Rule Map for Promise
 */
export const promiseDummyRuleMap: DummyRuleMap = {
  ...promiseCorrectnessDummyRuleMap,
  ...promisePedanticDummyRuleMap,
  ...promisePerformanceDummyRuleMap,
  ...promiseRestrictionDummyRuleMap,
  ...promiseStyleDummyRuleMap,
  ...promiseSuspiciousDummyRuleMap,
} as const;
