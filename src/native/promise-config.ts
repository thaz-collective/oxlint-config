import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for Promise configured - Error By Default with customizations
 */
export const promiseCorrectnessDummyRuleMap = {
  // node/callback-return, node/handle-callback-err, promise/no-promise-in-callback, promise/prefer-await-to-callbacks
  'promise/no-callback-in-promise': ['error'],
  // promise/spec-only, promise/valid-params
  'promise/no-new-statics': ['error'],
  // promise/no-new-statics, promise/spec-only
  'promise/valid-params': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for Promise configured - Off By Default with customizations
 */
export const promiseNurseryDummyRuleMap = {
  // eslint/no-unsafe-finally
  'promise/no-return-in-finally': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for Promise configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const promisePedanticDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for Promise configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const promisePerfDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for Promise configured - Off By Default with customizations
 */
export const promiseRestrictionDummyRuleMap = {
  // oxc/no-async-endpoint-handlers, typescript/no-floating-promises, typescript/no-misused-promises
  'promise/catch-or-return': ['error'],
  // promise/no-new-statics, promise/valid-params
  'promise/spec-only': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for Promise configured - Off By Default with customizations
 */
export const promiseStyleDummyRuleMap = {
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
} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for Promise configured - Error By Default with customizations
 */
export const promiseSuspiciousDummyRuleMap = {
  // eslint/array-callback-return, eslint/getter-return, typescript/consistent-return
  'promise/always-return': ['error'],
  // eslint/no-async-promise-executor, eslint/no-promise-executor-return
  'promise/no-multiple-resolved': ['error'],
  // node/callback-return, node/handle-callback-err, promise/no-callback-in-promise, promise/prefer-await-to-callbacks
  'promise/no-promise-in-callback': ['error'],
} as const satisfies DummyRuleMap;

/**
 * Rule Map for Promise
 */
export const promiseRuleMap = {
  ...promiseCorrectnessDummyRuleMap,
  ...promisePedanticDummyRuleMap,
  ...promisePerfDummyRuleMap,
  ...promiseRestrictionDummyRuleMap,
  ...promiseStyleDummyRuleMap,
  ...promiseSuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
