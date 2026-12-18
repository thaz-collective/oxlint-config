import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for TypeScript configured - Error By Default with customizations
 */
export const typeScriptCorrectnessDummyRuleMap: DummyRuleMap = {
  // typescript/return-await, unicorn/no-unnecessary-await
  'typescript/await-thenable': ['error'],
  // eslint/no-delete-var, typescript/no-dynamic-delete
  'typescript/no-array-delete': ['error'],
  // typescript/restrict-plus-operands, typescript/restrict-template-expressions
  'typescript/no-base-to-string': ['error'],
  // oxc/no-const-enum, typescript/no-mixed-enums, typescript/prefer-enum-initializers, typescript/prefer-literal-enum-member
  'typescript/no-duplicate-enum-values': ['error'],
  // typescript/no-redundant-type-constituents
  'typescript/no-duplicate-type-constituents': ['error'],
  // typescript/no-confusing-non-null-assertion, typescript/no-non-null-asserted-nullish-coalescing, typescript/no-non-null-asserted-optional-chain, typescript/no-non-null-assertion, typescript/non-nullable-type-assertion-style
  'typescript/no-extra-non-null-assertion': ['error'],
  // oxc/no-async-endpoint-handlers, promise/catch-or-return, typescript/no-misused-promises
  'typescript/no-floating-promises': ['error'],
  // typescript/prefer-for-of, unicorn/no-array-for-each, unicorn/no-array-reduce
  'typescript/no-for-in-array': ['error'],
  // eslint/no-eval, eslint/no-implied-eval, eslint/no-new-func
  'typescript/no-implied-eval': ['error'],
  // eslint/no-void
  'typescript/no-meaningless-void-operator': ['error'],
  'typescript/no-misused-new': ['error'],
  // eslint/prefer-object-spread, oxc/no-rest-spread-properties
  'typescript/no-misused-spread': ['error'],
  // eslint/no-unsafe-optional-chaining, oxc/no-optional-chaining, typescript/no-confusing-non-null-assertion, typescript/no-extra-non-null-assertion, typescript/no-non-null-asserted-nullish-coalescing, typescript/no-non-null-assertion, typescript/non-nullable-type-assertion-style, typescript/prefer-optional-chain
  'typescript/no-non-null-asserted-optional-chain': ['error'],
  // typescript/no-duplicate-type-constituents
  'typescript/no-redundant-type-constituents': ['error'],
  // unicorn/no-this-assignment
  'typescript/no-this-alias': ['error'],
  // eslint/no-useless-constructor, typescript/parameter-properties
  'typescript/no-unnecessary-parameter-property-assignment': ['error'],
  // eslint/no-redeclare, eslint/no-shadow, eslint/no-shadow-restricted-names
  'typescript/no-unsafe-declaration-merging': ['error'],
  'typescript/no-unsafe-unary-minus': ['error'],
  // eslint/default-param-last, unicorn/no-object-as-default-parameter, unicorn/prefer-default-parameters
  'typescript/no-useless-default-assignment': ['error'],
  // import/unambiguous
  'typescript/no-useless-empty-export': ['error'],
  // eslint/no-new-native-nonconstructor, eslint/no-new-wrappers, typescript/ban-types, typescript/no-empty-object-type, typescript/no-restricted-types, typescript/no-unsafe-function-type, unicorn/new-for-builtins
  'typescript/no-wrapper-object-types': ['error'],
  // typescript/consistent-type-assertions, typescript/no-unnecessary-type-assertion, typescript/no-unsafe-type-assertion, typescript/non-nullable-type-assertion-style
  'typescript/prefer-as-const': ['error'],
  // typescript/no-namespace, typescript/no-unnecessary-qualifier
  'typescript/prefer-namespace-keyword': ['error'],
  // unicorn/no-array-reverse, unicorn/no-array-sort
  'typescript/require-array-sort-compare': ['error'],
  // typescript/no-base-to-string, typescript/restrict-plus-operands
  'typescript/restrict-template-expressions': ['error'],
  'typescript/triple-slash-reference': ['error'],
  // oxc/no-this-in-exported-function, react/no-this-in-sfc
  'typescript/unbound-method': ['error'],
} as const;

/**
 * All Nursery Rule Map for TypeScript configured - Off By Default with customizations
 */
export const typeScriptNurseryDummyRuleMap: DummyRuleMap = {
  // eslint/no-constant-binary-expression, eslint/no-constant-condition, oxc/bad-object-literal-comparison
  'typescript/no-unnecessary-condition': ['off'],
  // eslint/no-unsafe-optional-chaining, oxc/no-optional-chaining, typescript/no-non-null-asserted-optional-chain
  'typescript/prefer-optional-chain': ['off'],
} as const;

/**
 * All Pedantic Rule Map for TypeScript configured - Off By Default with customizations
 */
export const typeScriptPedanticDummyRuleMap: DummyRuleMap = {
  // react/rule-suppression, typescript/ban-tslint-comment, typescript/prefer-ts-expect-error, unicorn/no-abusive-eslint-disable
  'typescript/ban-ts-comment': [
    'error',
    {
      'ts-expect-error': 'allow-with-description',
      'ts-ignore': true,
      'ts-nocheck': true,
      'ts-check': false,
      minimumDescriptionLength: 10,
    },
  ],
  // typescript/no-empty-object-type, typescript/no-restricted-types, typescript/no-unsafe-function-type, typescript/no-wrapper-object-types
  'typescript/ban-types': ['off'],
  // typescript/no-invalid-void-type, typescript/strict-void-return
  'typescript/no-confusing-void-expression': ['error'],
  'typescript/no-deprecated': ['error'],
  // oxc/no-async-endpoint-handlers, promise/catch-or-return, typescript/no-floating-promises
  'typescript/no-misused-promises': ['error'],
  // oxc/no-const-enum, typescript/no-duplicate-enum-values, typescript/prefer-enum-initializers, typescript/prefer-literal-enum-member
  'typescript/no-mixed-enums': ['error'],
  // typescript/no-explicit-any, typescript/no-unsafe-assignment, typescript/no-unsafe-call, typescript/no-unsafe-member-access, typescript/no-unsafe-return
  'typescript/no-unsafe-argument': ['error'],
  // typescript/no-explicit-any, typescript/no-unsafe-argument, typescript/no-unsafe-call, typescript/no-unsafe-member-access, typescript/no-unsafe-return
  'typescript/no-unsafe-assignment': ['error'],
  // typescript/no-explicit-any, typescript/no-unsafe-argument, typescript/no-unsafe-assignment, typescript/no-unsafe-member-access, typescript/no-unsafe-return
  'typescript/no-unsafe-call': ['error'],
  // typescript/ban-types, typescript/no-empty-object-type, typescript/no-restricted-types, typescript/no-wrapper-object-types
  'typescript/no-unsafe-function-type': ['error'],
  // typescript/no-explicit-any, typescript/no-unsafe-argument, typescript/no-unsafe-assignment, typescript/no-unsafe-call, typescript/no-unsafe-return
  'typescript/no-unsafe-member-access': ['error'],
  // typescript/no-explicit-any, typescript/no-unsafe-argument, typescript/no-unsafe-assignment, typescript/no-unsafe-call, typescript/no-unsafe-member-access
  'typescript/no-unsafe-return': ['error'],
  // eslint/no-throw-literal, oxc/missing-throw, unicorn/throw-new-error
  'typescript/only-throw-error': ['off'],
  // oxc/no-const-enum, typescript/no-duplicate-enum-values, typescript/no-mixed-enums, typescript/prefer-literal-enum-member
  'typescript/prefer-enum-initializers': ['error'],
  // unicorn/prefer-includes
  'typescript/prefer-includes': ['error'],
  // eslint/logical-assignment-operators, unicorn/prefer-logical-operator-over-ternary
  'typescript/prefer-nullish-coalescing': ['error'],
  // eslint/prefer-promise-reject-errors
  'typescript/prefer-promise-reject-errors': ['error'],
  // TODO - add this one in
  // typescript/prefer-readonly
  'typescript/prefer-readonly-parameter-types': ['off'],
  // react/rule-suppression, typescript/ban-ts-comment, typescript/ban-tslint-comment, unicorn/no-abusive-eslint-disable
  'typescript/prefer-ts-expect-error': ['error'],
  // eslint/accessor-pairs, eslint/grouped-accessor-pairs, unicorn/no-accessor-recursion
  'typescript/related-getter-setter-pairs': ['error'],
  // eslint/require-await, typescript/promise-function-async
  'typescript/require-await': ['error'],
  // typescript/no-base-to-string, typescript/restrict-template-expressions
  'typescript/restrict-plus-operands': [
    'error',
    { allowAny: false, allowBoolean: false, allowNullish: false, allowNumberAndString: false, allowRegExp: false },
  ],
  // typescript/await-thenable, unicorn/no-unnecessary-await
  'typescript/return-await': ['error', 'always'],
  // eslint/no-extra-boolean-cast, typescript/no-unnecessary-boolean-literal-compare
  'typescript/strict-boolean-expressions': ['off'],
  // typescript/no-confusing-void-expression, typescript/no-invalid-void-type
  'typescript/strict-void-return': ['error'],
  // eslint/default-case, eslint/default-case-last
  'typescript/switch-exhaustiveness-check': ['error', { considerDefaultExhaustiveForUnions: true }],
} as const;

/**
 * All Perf Rule Map for TypeScript configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const typeScriptPerformanceDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Restriction Rule Map for TypeScript configured - Off By Default with customizations
 */
export const typeScriptRestrictionDummyRuleMap: DummyRuleMap = {
  // typescript/explicit-module-boundary-types, typescript/no-inferrable-types
  'typescript/explicit-function-return-type': ['off'],
  'typescript/explicit-member-accessibility': ['off'],
  // typescript/explicit-function-return-type, typescript/no-inferrable-types
  'typescript/explicit-module-boundary-types': ['off'],
  // eslint/no-delete-var, typescript/no-array-delete
  'typescript/no-dynamic-delete': ['error'],
  // typescript/ban-types, typescript/no-empty-interface, typescript/no-generated-empty-object-type, typescript/no-restricted-types, typescript/no-unsafe-function-type, typescript/no-wrapper-object-types
  'typescript/no-empty-object-type': ['error'],
  // typescript/no-unsafe-argument, typescript/no-unsafe-assignment, typescript/no-unsafe-call, typescript/no-unsafe-member-access, typescript/no-unsafe-return
  'typescript/no-explicit-any': ['error'],
  // import/consistent-type-specifier-style, typescript/consistent-type-exports, typescript/consistent-type-imports
  'typescript/no-import-type-side-effects': ['error'],
  // typescript/no-confusing-void-expression, typescript/strict-void-return
  'typescript/no-invalid-void-type': ['error'],
  // typescript/no-unnecessary-qualifier, typescript/prefer-namespace-keyword
  'typescript/no-namespace': ['error'],
  // typescript/no-confusing-non-null-assertion, typescript/no-extra-non-null-assertion, typescript/no-non-null-asserted-nullish-coalescing, typescript/no-non-null-asserted-optional-chain, typescript/non-nullable-type-assertion-style
  'typescript/no-non-null-assertion': ['error'],
  // import/no-amd, import/no-commonjs, import/no-dynamic-require, node/global-require, node/no-mixed-requires, node/no-new-require, typescript/no-var-requires, unicorn/prefer-module
  'typescript/no-require-imports': ['error'],
  // eslint/id-denylist, eslint/no-restricted-exports, eslint/no-restricted-globals, eslint/no-restricted-imports, eslint/no-restricted-properties, typescript/ban-types, typescript/no-empty-object-type, typescript/no-unsafe-function-type, typescript/no-wrapper-object-types
  'typescript/no-restricted-types': ['off'],
  // import/no-amd, import/no-commonjs, typescript/no-require-imports, unicorn/prefer-module
  'typescript/no-var-requires': ['off'],
  // typescript/consistent-type-assertions, typescript/no-confusing-non-null-assertion, typescript/no-extra-non-null-assertion, typescript/no-non-null-asserted-nullish-coalescing, typescript/no-non-null-asserted-optional-chain, typescript/no-non-null-assertion, typescript/no-unnecessary-type-assertion, typescript/no-unsafe-type-assertion, typescript/prefer-as-const
  'typescript/non-nullable-type-assertion-style': ['error'],
  // oxc/no-const-enum, typescript/no-duplicate-enum-values, typescript/no-mixed-enums, typescript/prefer-enum-initializers
  'typescript/prefer-literal-enum-member': ['error'],
  // eslint/require-await, typescript/require-await
  'typescript/promise-function-async': ['error'],
  // unicorn/catch-error-name, unicorn/prefer-optional-catch-binding
  'typescript/use-unknown-in-catch-callback-variable': ['error'],
} as const;

/**
 * All Style Rule Map for TypeScript configured - Off By Default with customizations
 */
export const typeScriptStyleDummyRuleMap: DummyRuleMap = {
  // typescript/unified-signatures
  'typescript/adjacent-overload-signatures': ['error'],
  'typescript/array-type': ['error'],
  // react/rule-suppression, typescript/ban-ts-comment, typescript/prefer-ts-expect-error, unicorn/no-abusive-eslint-disable
  'typescript/ban-tslint-comment': ['error'],
  // react/state-in-constructor, unicorn/prefer-class-fields
  'typescript/class-literal-property-style': ['error'],
  'typescript/consistent-generic-constructors': ['error'],
  'typescript/consistent-indexed-object-style': ['error'],
  // typescript/no-unnecessary-type-assertion, typescript/no-unsafe-type-assertion, typescript/non-nullable-type-assertion-style, typescript/prefer-as-const
  'typescript/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
  'typescript/consistent-type-definitions': ['error'],
  // import/consistent-type-specifier-style, typescript/consistent-type-imports, typescript/no-import-type-side-effects
  'typescript/consistent-type-exports': ['error'],
  // import/consistent-type-specifier-style, typescript/consistent-type-exports, typescript/no-import-type-side-effects
  'typescript/consistent-type-imports': ['off'],
  'typescript/dot-notation': ['error'],
  'typescript/method-signature-style': ['error', 'property'],
  // typescript/no-empty-object-type, typescript/no-generated-empty-object-type
  'typescript/no-empty-interface': ['error', { allowSingleExtends: true }],
  // typescript/explicit-function-return-type, typescript/explicit-module-boundary-types
  'typescript/no-inferrable-types': ['error'],
  // typescript/no-namespace, typescript/prefer-namespace-keyword
  'typescript/no-unnecessary-qualifier': ['error'],
  // eslint/no-useless-constructor, typescript/no-unnecessary-parameter-property-assignment
  'typescript/parameter-properties': ['error'],
  // unicorn/prefer-array-find
  'typescript/prefer-find': ['error'],
  // typescript/no-for-in-array, unicorn/no-array-for-each, unicorn/no-array-reduce
  'typescript/prefer-for-of': ['error'],
  'typescript/prefer-function-type': ['error'],
  // typescript/prefer-readonly-parameter-types
  'typescript/prefer-readonly': ['error'],
  // unicorn/no-array-reduce
  'typescript/prefer-reduce-type-parameter': ['error'],
  // unicorn/prefer-regexp-test
  'typescript/prefer-regexp-exec': ['error'],
  'typescript/prefer-return-this-type': ['error'],
  // unicorn/prefer-string-starts-ends-with
  'typescript/prefer-string-starts-ends-with': ['error'],
  // typescript/adjacent-overload-signatures
  'typescript/unified-signatures': ['error'],
} as const;

/**
 * All Suspicious Rule Map for TypeScript configured - Error By Default with customizations
 */
export const typeScriptSuspiciousDummyRuleMap: DummyRuleMap = {
  // eslint/array-callback-return, eslint/getter-return, promise/always-return
  'typescript/consistent-return': ['error'],
  // typescript/no-extra-non-null-assertion, typescript/no-non-null-asserted-nullish-coalescing, typescript/no-non-null-asserted-optional-chain, typescript/no-non-null-assertion, typescript/non-nullable-type-assertion-style
  'typescript/no-confusing-non-null-assertion': ['error'],
  // unicorn/no-static-only-class
  'typescript/no-extraneous-class': ['error'],
  // typescript/no-empty-interface, typescript/no-empty-object-type
  'typescript/no-generated-empty-object-type': ['error'],
  // typescript/no-confusing-non-null-assertion, typescript/no-extra-non-null-assertion, typescript/no-non-null-asserted-optional-chain, typescript/no-non-null-assertion, typescript/non-nullable-type-assertion-style
  'typescript/no-non-null-asserted-nullish-coalescing': ['error'],
  // eslint/no-extra-boolean-cast, typescript/strict-boolean-expressions
  'typescript/no-unnecessary-boolean-literal-compare': ['error'],
  // eslint/no-useless-concat
  'typescript/no-unnecessary-template-expression': ['error'],
  // typescript/no-unnecessary-type-constraint, typescript/no-unnecessary-type-parameters
  'typescript/no-unnecessary-type-arguments': ['error'],
  // typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion, typescript/non-nullable-type-assertion-style, typescript/prefer-as-const
  'typescript/no-unnecessary-type-assertion': ['error'],
  // typescript/no-unnecessary-type-arguments, typescript/no-unnecessary-type-parameters
  'typescript/no-unnecessary-type-constraint': ['error'],
  // eslint/no-implicit-coercion, unicorn/prefer-native-coercion-functions, unicorn/prefer-number-coercion
  'typescript/no-unnecessary-type-conversion': ['error'],
  // typescript/no-unnecessary-type-arguments, typescript/no-unnecessary-type-constraint
  'typescript/no-unnecessary-type-parameters': ['error'],
  // typescript/no-unsafe-enum-assignment
  'typescript/no-unsafe-class-instance-assignment': ['error'],
  // typescript/no-unsafe-class-instance-assignment, typescript/no-unsafe-enum-comparison
  'typescript/no-unsafe-enum-assignment': ['error'],
  // typescript/no-unsafe-enum-assignment
  'typescript/no-unsafe-enum-comparison': ['error'],
  // typescript/consistent-type-assertions, typescript/no-unnecessary-type-assertion, typescript/non-nullable-type-assertion-style, typescript/prefer-as-const
  'typescript/no-unsafe-type-assertion': ['error'],
} as const;

/**
 * Rule Map for TypeScript
 */
export const typeScriptDummyRuleMap: DummyRuleMap = {
  ...typeScriptCorrectnessDummyRuleMap,
  ...typeScriptPedanticDummyRuleMap,
  ...typeScriptPerformanceDummyRuleMap,
  ...typeScriptRestrictionDummyRuleMap,
  ...typeScriptStyleDummyRuleMap,
  ...typeScriptSuspiciousDummyRuleMap,
} as const;
