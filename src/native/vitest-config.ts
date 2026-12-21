import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for Vitest configured - Error By Default with customizations
 */
export const vitestCorrectnessDummyRuleMap: DummyRuleMap = {
  // vitest/no-standalone-expect, vitest/prefer-expect-assertions
  'vitest/expect-expect': ['error'],
  // vitest/no-mocks-import, vitest/prefer-import-in-mock
  'vitest/hoisted-apis-on-top': ['error'],
  // vitest/no-conditional-in-test, vitest/no-conditional-tests
  'vitest/no-conditional-expect': ['error'],
  // vitest/no-conditional-expect, vitest/no-conditional-in-test
  'vitest/no-conditional-tests': ['error'],
  // vitest/no-commented-out-tests, vitest/no-focused-tests, vitest/no-test-prefixes
  'vitest/no-disabled-tests': ['error'],
  // vitest/no-commented-out-tests, vitest/no-disabled-tests, vitest/no-test-prefixes
  'vitest/no-focused-tests': ['error'],
  // vitest/expect-expect, vitest/prefer-expect-assertions
  'vitest/no-standalone-expect': [
    'error',
    {
      additionalTestBlockFunctions: ['extendedTest', 'extendedTest.for'],
    },
  ],
  // vitest/no-interpolation-in-snapshots, vitest/no-large-snapshots, vitest/require-local-test-context-for-concurrent-snapshots
  'vitest/prefer-snapshot-hint': ['error'],
  // vitest/no-unneeded-async-expect-function, vitest/prefer-expect-resolves, vitest/valid-expect, vitest/valid-expect-in-promise
  'vitest/require-awaited-expect-poll': ['error'],
  // vitest/no-interpolation-in-snapshots, vitest/no-large-snapshots, vitest/prefer-snapshot-hint
  'vitest/require-local-test-context-for-concurrent-snapshots': ['error'],
  // vitest/prefer-spy-on
  'vitest/require-mock-type-parameters': ['error'],
  'vitest/require-to-throw-message': ['error'],
  // vitest/max-nested-describe, vitest/require-top-level-describe
  'vitest/valid-describe-callback': ['error'],
  // vitest/no-unneeded-async-expect-function, vitest/prefer-expect-resolves, vitest/require-awaited-expect-poll, vitest/valid-expect-in-promise
  'vitest/valid-expect': ['error'],
  // vitest/no-unneeded-async-expect-function, vitest/prefer-expect-resolves, vitest/require-awaited-expect-poll, vitest/valid-expect
  'vitest/valid-expect-in-promise': ['error'],
  // vitest/no-identical-title, vitest/prefer-describe-function-title, vitest/prefer-lowercase-title
  'vitest/valid-title': ['error'],
  // vitest/prefer-todo
  'vitest/warn-todo': ['error'],
} as const;

/**
 * All Nursery Rule Map for Vitest configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const vitestNurseryDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Pedantic Rule Map for Vitest configured - Off By Default with customizations
 */
export const vitestPedanticDummyRuleMap: DummyRuleMap = {
  // vitest/no-conditional-expect, vitest/no-conditional-tests
  'vitest/no-conditional-in-test': ['error'],
} as const;

/**
 * All Perf Rule Map for Vitest configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const vitestPerformanceDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Restriction Rule Map for Vitest configured - Off By Default with customizations
 */
export const vitestRestrictionDummyRuleMap: DummyRuleMap = {
  'vitest/require-test-timeout': ['off'],
} as const;

/**
 * All Style Rule Map for Vitest configured - Off By Default with customizations
 */
export const vitestStyleDummyRuleMap: DummyRuleMap = {
  // vitest/prefer-each
  'vitest/consistent-each-for': ['error'],
  // react/jsx-filename-extension, unicorn/filename-case
  'vitest/consistent-test-filename': ['off'],
  'vitest/consistent-test-it': ['error', { withinDescribe: 'test' }],
  // vitest/no-importing-vitest-globals, vitest/prefer-importing-vitest-globals
  'vitest/consistent-vitest-vi': ['error'],
  // eslint/max-classes-per-file, eslint/max-lines, eslint/max-lines-per-function, eslint/max-params, eslint/max-statements, import/max-dependencies
  'vitest/max-expects': ['off'],
  // eslint/complexity, eslint/max-depth, eslint/max-nested-callbacks, react/jsx-max-depth, unicorn/max-nested-calls, vitest/require-top-level-describe, vitest/valid-describe-callback
  'vitest/max-nested-describe': ['off'],
  'vitest/no-alias-methods': ['error'],
  // vitest/no-hooks, vitest/prefer-hooks-in-order, vitest/prefer-hooks-on-top, vitest/require-hook
  'vitest/no-duplicate-hooks': ['error'],
  // vitest/no-duplicate-hooks, vitest/prefer-hooks-in-order, vitest/prefer-hooks-on-top, vitest/require-hook
  'vitest/no-hooks': ['off'],
  // vitest/prefer-describe-function-title, vitest/prefer-lowercase-title, vitest/valid-title
  'vitest/no-identical-title': ['error'],
  'vitest/no-import-node-test': ['error'],
  // vitest/consistent-vitest-vi, vitest/prefer-importing-vitest-globals
  'vitest/no-importing-vitest-globals': ['off'],
  // vitest/no-large-snapshots, vitest/prefer-snapshot-hint, vitest/require-local-test-context-for-concurrent-snapshots
  'vitest/no-interpolation-in-snapshots': ['error'],
  // vitest/no-interpolation-in-snapshots, vitest/prefer-snapshot-hint, vitest/require-local-test-context-for-concurrent-snapshots
  'vitest/no-large-snapshots': ['off'],
  // vitest/hoisted-apis-on-top, vitest/prefer-import-in-mock
  'vitest/no-mocks-import': ['error'],
  // vitest/no-restricted-vi-methods
  'vitest/no-restricted-matchers': ['off'],
  // vitest/no-restricted-matchers
  'vitest/no-restricted-vi-methods': ['off'],
  // vitest/no-commented-out-tests, vitest/no-disabled-tests, vitest/no-focused-tests
  'vitest/no-test-prefixes': ['error'],
  'vitest/no-test-return-statement': ['error'],
  // vitest/prefer-expect-resolves, vitest/require-awaited-expect-poll, vitest/valid-expect, vitest/valid-expect-in-promise
  'vitest/no-unneeded-async-expect-function': ['error'],
  // vitest/padding-around-after-each-blocks, vitest/padding-around-all, vitest/padding-around-before-all-blocks, vitest/padding-around-before-each-blocks, vitest/padding-around-describe-blocks, vitest/padding-around-expect-groups, vitest/padding-around-test-blocks
  'vitest/padding-around-after-all-blocks': ['off'],
  // vitest/padding-around-after-all-blocks, vitest/padding-around-all, vitest/padding-around-before-all-blocks, vitest/padding-around-before-each-blocks, vitest/padding-around-describe-blocks, vitest/padding-around-expect-groups, vitest/padding-around-test-blocks
  'vitest/padding-around-after-each-blocks': ['off'],
  // vitest/padding-around-after-all-blocks, vitest/padding-around-after-each-blocks, vitest/padding-around-before-all-blocks, vitest/padding-around-before-each-blocks, vitest/padding-around-describe-blocks, vitest/padding-around-expect-groups, vitest/padding-around-test-blocks
  'vitest/padding-around-all': ['error'],
  // vitest/padding-around-after-all-blocks, vitest/padding-around-after-each-blocks, vitest/padding-around-all, vitest/padding-around-before-each-blocks, vitest/padding-around-describe-blocks, vitest/padding-around-expect-groups, vitest/padding-around-test-blocks
  'vitest/padding-around-before-all-blocks': ['off'],
  // vitest/padding-around-after-all-blocks, vitest/padding-around-after-each-blocks, vitest/padding-around-all, vitest/padding-around-before-all-blocks, vitest/padding-around-describe-blocks, vitest/padding-around-expect-groups, vitest/padding-around-test-blocks
  'vitest/padding-around-before-each-blocks': ['off'],
  // vitest/padding-around-after-all-blocks, vitest/padding-around-after-each-blocks, vitest/padding-around-all, vitest/padding-around-before-all-blocks, vitest/padding-around-before-each-blocks, vitest/padding-around-expect-groups, vitest/padding-around-test-blocks
  'vitest/padding-around-describe-blocks': ['off'],
  // vitest/padding-around-after-all-blocks, vitest/padding-around-after-each-blocks, vitest/padding-around-all, vitest/padding-around-before-all-blocks, vitest/padding-around-before-each-blocks, vitest/padding-around-describe-blocks, vitest/padding-around-test-blocks
  'vitest/padding-around-expect-groups': ['off'],
  // vitest/padding-around-after-all-blocks, vitest/padding-around-after-each-blocks, vitest/padding-around-all, vitest/padding-around-before-all-blocks, vitest/padding-around-before-each-blocks, vitest/padding-around-describe-blocks, vitest/padding-around-expect-groups
  'vitest/padding-around-test-blocks': ['off'],
  // vitest/prefer-called-once, vitest/prefer-called-times, vitest/prefer-called-with, vitest/prefer-to-have-been-called-times
  'vitest/prefer-called-exactly-once-with': ['off'],
  // vitest/prefer-called-exactly-once-with, vitest/prefer-called-times, vitest/prefer-called-with, vitest/prefer-to-have-been-called-times
  'vitest/prefer-called-once': ['error'],
  // vitest/prefer-called-exactly-once-with, vitest/prefer-called-once, vitest/prefer-called-with, vitest/prefer-to-have-been-called-times
  'vitest/prefer-called-times': ['off'],
  // vitest/prefer-called-exactly-once-with, vitest/prefer-called-once, vitest/prefer-called-times, vitest/prefer-to-have-been-called-times
  'vitest/prefer-called-with': ['error'],
  // vitest/prefer-equality-matcher, vitest/prefer-strict-equal, vitest/prefer-to-be
  'vitest/prefer-comparison-matcher': ['error'],
  // vitest/no-identical-title, vitest/prefer-lowercase-title, vitest/valid-title
  'vitest/prefer-describe-function-title': ['off'],
  // vitest/consistent-each-for
  'vitest/prefer-each': ['error'],
  // vitest/prefer-comparison-matcher, vitest/prefer-strict-equal, vitest/prefer-to-be
  'vitest/prefer-equality-matcher': ['error'],
  // vitest/expect-expect, vitest/no-standalone-expect
  'vitest/prefer-expect-assertions': ['off'],
  // vitest/no-unneeded-async-expect-function, vitest/require-awaited-expect-poll, vitest/valid-expect, vitest/valid-expect-in-promise
  'vitest/prefer-expect-resolves': ['error'],
  'vitest/prefer-expect-type-of': ['off'],
  // vitest/no-duplicate-hooks, vitest/no-hooks, vitest/prefer-hooks-on-top, vitest/require-hook
  'vitest/prefer-hooks-in-order': ['error'],
  // vitest/no-duplicate-hooks, vitest/no-hooks, vitest/prefer-hooks-in-order, vitest/require-hook
  'vitest/prefer-hooks-on-top': ['error'],
  // vitest/hoisted-apis-on-top, vitest/no-mocks-import
  'vitest/prefer-import-in-mock': ['off'],
  // vitest/consistent-vitest-vi, vitest/no-importing-vitest-globals
  'vitest/prefer-importing-vitest-globals': ['error'],
  // vitest/no-identical-title, vitest/prefer-describe-function-title, vitest/valid-title
  'vitest/prefer-lowercase-title': ['error'],
  // vitest/prefer-mock-return-shorthand
  'vitest/prefer-mock-promise-shorthand': ['error'],
  // vitest/prefer-mock-promise-shorthand
  'vitest/prefer-mock-return-shorthand': ['off'],
  // vitest/require-mock-type-parameters
  'vitest/prefer-spy-on': ['error'],
  // vitest/prefer-to-be-falsy, vitest/prefer-to-be-truthy
  'vitest/prefer-strict-boolean-matchers': ['off'],
  // vitest/prefer-comparison-matcher, vitest/prefer-equality-matcher, vitest/prefer-to-be
  'vitest/prefer-strict-equal': ['error'],
  // vitest/prefer-comparison-matcher, vitest/prefer-equality-matcher, vitest/prefer-strict-equal
  'vitest/prefer-to-be': ['error'],
  // vitest/prefer-strict-boolean-matchers, vitest/prefer-to-be-truthy
  'vitest/prefer-to-be-falsy': ['error'],
  'vitest/prefer-to-be-object': ['error'],
  // vitest/prefer-strict-boolean-matchers, vitest/prefer-to-be-falsy
  'vitest/prefer-to-be-truthy': ['error'],
  'vitest/prefer-to-contain': ['error'],
  // vitest/prefer-called-exactly-once-with, vitest/prefer-called-once, vitest/prefer-called-times, vitest/prefer-called-with
  'vitest/prefer-to-have-been-called-times': ['off'],
  'vitest/prefer-to-have-length': ['error'],
  // vitest/warn-todo
  'vitest/prefer-todo': ['error'],
  // TODO - add this one back?
  // vitest/no-duplicate-hooks, vitest/no-hooks, vitest/prefer-hooks-in-order, vitest/prefer-hooks-on-top
  'vitest/require-hook': ['off'],
  // vitest/max-nested-describe, vitest/valid-describe-callback
  'vitest/require-top-level-describe': ['error'],
} as const;

/**
 * All Suspicious Rule Map for Vitest configured - Error By Default with customizations
 */
export const vitestSuspiciousDummyRuleMap: DummyRuleMap = {
  // vitest/no-disabled-tests, vitest/no-focused-tests, vitest/no-test-prefixes
  'vitest/no-commented-out-tests': ['error'],
} as const;

/**
 * Rule Map for Vitest
 */
export const vitestDummyRuleMap: DummyRuleMap = {
  ...vitestCorrectnessDummyRuleMap,
  ...vitestPedanticDummyRuleMap,
  ...vitestPerformanceDummyRuleMap,
  ...vitestRestrictionDummyRuleMap,
  ...vitestStyleDummyRuleMap,
  ...vitestSuspiciousDummyRuleMap,
} as const;
