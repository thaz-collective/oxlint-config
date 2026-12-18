import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for OXC configured - Error By Default with customizations
 */
export const oxcCorrectnessDummyRuleMap = {
  // eslint/prefer-rest-params
  'oxc/bad-array-method-on-arguments': ['error'],
  'oxc/bad-char-at-comparison': ['error'],
  // eslint/no-self-compare, oxc/const-comparisons, oxc/double-comparisons
  'oxc/bad-comparison-sequence': ['error'],
  // oxc/bad-replace-all-arg, unicorn/prefer-string-replace-all
  'oxc/bad-match-all-arg': ['error'],
  // unicorn/prefer-math-min-max
  'oxc/bad-min-max-func': ['error'],
  // eslint/no-constant-binary-expression, eslint/no-constant-condition, typescript/no-unnecessary-condition
  'oxc/bad-object-literal-comparison': ['error'],
  // oxc/bad-match-all-arg, unicorn/prefer-string-replace-all
  'oxc/bad-replace-all-arg': ['error'],
  // eslint/no-self-compare, oxc/bad-comparison-sequence, oxc/double-comparisons
  'oxc/const-comparisons': ['error'],
  // eslint/no-self-compare, oxc/bad-comparison-sequence, oxc/const-comparisons
  'oxc/double-comparisons': ['error'],
  'oxc/erasing-op': ['error'],
  // eslint/no-throw-literal, typescript/only-throw-error, unicorn/throw-new-error
  'oxc/missing-throw': ['error'],
  // eslint/radix, unicorn/prefer-number-properties
  'oxc/number-arg-out-of-range': ['error'],
  // eslint/no-unassigned-vars, eslint/no-unused-vars, eslint/no-useless-assignment
  'oxc/only-used-in-recursion': ['error'],
  // eslint/no-array-constructor, unicorn/no-array-fill-with-reference-type, unicorn/no-new-array
  'oxc/uninvoked-array-callback': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for OXC configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const oxcNurseryDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for OXC configured - Off By Default with customizations
 */
export const oxcPedanticDummyRuleMap = {
  // eslint/no-dupe-else-if, eslint/no-duplicate-case, unicorn/no-useless-switch-case
  'oxc/branches-sharing-code': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for OXC configured - Error By Default with customizations
 */
export const oxcPerfDummyRuleMap = {
  // oxc/no-map-spread
  'oxc/no-accumulating-spread': ['error'],
  // oxc/no-accumulating-spread
  'oxc/no-map-spread': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for OXC configured - Off By Default with customizations
 */
export const oxcRestrictionDummyRuleMap = {
  // eslint/no-bitwise, unicorn/prefer-math-trunc
  'oxc/bad-bitwise-operator': ['off'],
  // promise/prefer-await-to-callbacks, promise/prefer-await-to-then
  'oxc/no-async-await': ['off'],
  // unicorn/prefer-export-from
  'oxc/no-barrel-file': ['error'],
  // typescript/no-duplicate-enum-values, typescript/no-mixed-enums, typescript/prefer-enum-initializers, typescript/prefer-literal-enum-member
  'oxc/no-const-enum': ['error'],
  // eslint/no-unsafe-optional-chaining, typescript/no-non-null-asserted-optional-chain, typescript/prefer-optional-chain
  'oxc/no-optional-chaining': ['off'],
  // eslint/prefer-object-spread, typescript/no-misused-spread
  'oxc/no-rest-spread-properties': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for OXC configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const oxcStyleDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for OXC configured - Error By Default with customizations
 */
export const oxcSuspiciousDummyRuleMap = {
  'oxc/approx-constant': ['error'],
  // eslint/logical-assignment-operators, eslint/operator-assignment
  'oxc/misrefactored-assign-op': ['error'],
  // promise/catch-or-return, typescript/no-floating-promises, typescript/no-misused-promises
  'oxc/no-async-endpoint-handlers': ['error'],
  // react/no-this-in-sfc, typescript/unbound-method
  'oxc/no-this-in-exported-function': ['error'],
} as const satisfies DummyRuleMap;

/**
 * Rule Map for OXC
 */
export const oxcRuleMap = {
  ...oxcCorrectnessDummyRuleMap,
  ...oxcPedanticDummyRuleMap,
  ...oxcPerfDummyRuleMap,
  ...oxcRestrictionDummyRuleMap,
  ...oxcStyleDummyRuleMap,
  ...oxcSuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
