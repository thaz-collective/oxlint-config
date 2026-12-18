import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for Unicorn configured - Error By Default with customizations
 */
export const unicornCorrectnessDummyRuleMap = {
  // unicorn/no-single-promise-in-promise-methods
  'unicorn/no-await-in-promise-methods': ['error'],
  'unicorn/no-empty-file': ['error'],
  // unicorn/prefer-response-static-json
  'unicorn/no-invalid-fetch-options': ['error'],
  // unicorn/prefer-add-event-listener, unicorn/prefer-event-target
  'unicorn/no-invalid-remove-event-listener': ['error'],
  // eslint/no-array-constructor, oxc/uninvoked-array-callback, unicorn/no-array-fill-with-reference-type
  'unicorn/no-new-array': ['error'],
  // unicorn/no-await-in-promise-methods
  'unicorn/no-single-promise-in-promise-methods': ['error'],
  'unicorn/no-thenable': ['error'],
  // typescript/await-thenable, typescript/return-await
  'unicorn/no-unnecessary-await': ['error'],
  // unicorn/consistent-empty-array-spread, unicorn/no-useless-iterator-to-array, unicorn/no-useless-spread
  'unicorn/no-useless-fallback-in-spread': ['error'],
  'unicorn/no-useless-length-check': ['error'],
  // unicorn/consistent-empty-array-spread, unicorn/no-useless-fallback-in-spread, unicorn/no-useless-iterator-to-array
  'unicorn/no-useless-spread': ['error'],
  // unicorn/prefer-set-has
  'unicorn/prefer-set-size': ['error'],
  // typescript/prefer-string-starts-ends-with
  'unicorn/prefer-string-starts-ends-with': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for Unicorn configured - Off By Default with customizations
 */
export const unicornNurseryDummyRuleMap = {
  // unicorn/consistent-empty-array-spread, unicorn/no-useless-fallback-in-spread, unicorn/no-useless-spread
  'unicorn/no-useless-iterator-to-array': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for Unicorn configured - Off By Default with customizations
 */
export const unicornPedanticDummyRuleMap = {
  'unicorn/consistent-assert': ['error'],
  // unicorn/no-useless-fallback-in-spread, unicorn/no-useless-iterator-to-array, unicorn/no-useless-spread
  'unicorn/consistent-empty-array-spread': ['error'],
  // eslint/no-nonoctal-decimal-escape, eslint/no-useless-escape, unicorn/consistent-template-literal-escape, unicorn/no-hex-escape, unicorn/prefer-string-raw
  'unicorn/escape-case': ['error'],
  'unicorn/explicit-length-check': ['error'],
  // eslint/no-new-native-nonconstructor, eslint/no-new-wrappers, typescript/no-wrapper-object-types
  'unicorn/new-for-builtins': ['error'],
  'unicorn/no-array-callback-reference': ['error'],
  // eslint/no-nonoctal-decimal-escape, eslint/no-useless-escape, unicorn/consistent-template-literal-escape, unicorn/escape-case, unicorn/prefer-string-raw
  'unicorn/no-hex-escape': ['error'],
  // unicorn/prefer-single-call
  'unicorn/no-immediate-mutation': ['error'],
  // eslint/valid-typeof, unicorn/no-instanceof-builtins, unicorn/no-typeof-undefined
  'unicorn/no-instanceof-array': ['error'],
  // eslint/no-lonely-if
  'unicorn/no-lonely-if': ['error'],
  // eslint/no-negated-condition
  'unicorn/no-negated-condition': ['error'],
  // eslint/no-unsafe-negation
  'unicorn/no-negation-in-equality-check': ['error'],
  'unicorn/no-new-buffer': ['error'],
  // eslint/default-param-last, typescript/no-useless-default-assignment, unicorn/prefer-default-parameters
  'unicorn/no-object-as-default-parameter': ['error'],
  // typescript/no-extraneous-class
  'unicorn/no-static-only-class': ['error'],
  // typescript/no-this-alias
  'unicorn/no-this-assignment': ['error'],
  // eslint/no-undefined, eslint/valid-typeof, unicorn/no-instanceof-array, unicorn/no-instanceof-builtins, unicorn/no-null, unicorn/no-useless-undefined
  'unicorn/no-typeof-undefined': ['error'],
  // unicorn/no-magic-array-flat-depth, unicorn/prefer-array-flat, unicorn/prefer-array-flat-map
  'unicorn/no-unnecessary-array-flat-depth': ['error'],
  // unicorn/no-length-as-slice-end, unicorn/no-unnecessary-slice-end, unicorn/prefer-string-slice
  'unicorn/no-unnecessary-array-splice-count': ['error'],
  // unicorn/no-length-as-slice-end, unicorn/no-unnecessary-array-splice-count, unicorn/prefer-string-slice
  'unicorn/no-unnecessary-slice-end': ['error'],
  'unicorn/no-unreadable-iife': ['error'],
  // promise/no-return-wrap
  'unicorn/no-useless-promise-resolve-reject': ['error'],
  // eslint/no-dupe-else-if, eslint/no-duplicate-case, oxc/branches-sharing-code
  'unicorn/no-useless-switch-case': ['error'],
  // eslint/no-undefined, unicorn/no-null, unicorn/no-typeof-undefined
  'unicorn/no-useless-undefined': ['error'],
  // unicorn/no-magic-array-flat-depth, unicorn/no-unnecessary-array-flat-depth, unicorn/prefer-array-flat-map
  'unicorn/prefer-array-flat': ['error'],
  'unicorn/prefer-array-some': ['error'],
  // unicorn/prefer-negative-index
  'unicorn/prefer-at': ['error'],
  'unicorn/prefer-blob-reading-methods': ['error'],
  'unicorn/prefer-code-point': ['error'],
  'unicorn/prefer-date-now': ['error'],
  // unicorn/prefer-dom-node-remove, unicorn/prefer-modern-dom-apis
  'unicorn/prefer-dom-node-append': ['error'],
  'unicorn/prefer-dom-node-dataset': ['error'],
  // unicorn/prefer-dom-node-append, unicorn/prefer-modern-dom-apis
  'unicorn/prefer-dom-node-remove': ['error'],
  // unicorn/no-invalid-remove-event-listener, unicorn/prefer-add-event-listener
  'unicorn/prefer-event-target': ['error'],
  // node/no-path-concat
  'unicorn/prefer-import-meta-properties': ['error'],
  // oxc/bad-min-max-func
  'unicorn/prefer-math-min-max': ['error'],
  // eslint/no-bitwise, oxc/bad-bitwise-operator
  'unicorn/prefer-math-trunc': ['error'],
  // eslint/no-implicit-coercion, typescript/no-unnecessary-type-conversion, unicorn/prefer-number-coercion
  'unicorn/prefer-native-coercion-functions': ['error'],
  // eslint/no-implicit-coercion, typescript/no-unnecessary-type-conversion, unicorn/prefer-native-coercion-functions
  'unicorn/prefer-number-coercion': ['error'],
  'unicorn/prefer-prototype-methods': ['error'],
  'unicorn/prefer-query-selector': ['error'],
  // typescript/prefer-regexp-exec
  'unicorn/prefer-regexp-test': ['error'],
  // unicorn/no-immediate-mutation
  'unicorn/prefer-single-call': ['error'],
  // oxc/bad-match-all-arg, oxc/bad-replace-all-arg
  'unicorn/prefer-string-replace-all': ['error'],
  // unicorn/no-length-as-slice-end, unicorn/no-unnecessary-array-splice-count, unicorn/no-unnecessary-slice-end
  'unicorn/prefer-string-slice': ['error'],
  // node/no-top-level-await
  'unicorn/prefer-top-level-await': ['error'],
  // unicorn/custom-error-definition, unicorn/error-message, unicorn/no-useless-error-capture-stack-trace, unicorn/throw-new-error
  'unicorn/prefer-type-error': ['error'],
  // unicorn/explicit-timer-delay, unicorn/require-array-join-separator
  'unicorn/require-number-to-fixed-digits-argument': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for Unicorn configured - Error By Default with customizations
 */
export const unicornPerfDummyRuleMap = {
  // typescript/prefer-find
  'unicorn/prefer-array-find': ['error'],
  // unicorn/no-magic-array-flat-depth, unicorn/no-unnecessary-array-flat-depth, unicorn/prefer-array-flat
  'unicorn/prefer-array-flat-map': ['error'],
  // unicorn/prefer-set-size
  'unicorn/prefer-set-has': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for Unicorn configured - Off By Default with customizations
 */
export const unicornRestrictionDummyRuleMap = {
  // import/no-namespace
  'unicorn/import-style': ['off'],
  // react/rule-suppression, typescript/ban-ts-comment, typescript/ban-tslint-comment, typescript/prefer-ts-expect-error
  'unicorn/no-abusive-eslint-disable': ['error'],
  // import/no-anonymous-default-export
  'unicorn/no-anonymous-default-export': ['error'],
  // typescript/no-for-in-array, typescript/prefer-for-of, unicorn/no-array-reduce
  'unicorn/no-array-for-each': ['error'],
  // typescript/no-for-in-array, typescript/prefer-for-of, typescript/prefer-reduce-type-parameter, unicorn/no-array-for-each
  'unicorn/no-array-reduce': ['error'],
  'unicorn/no-document-cookie': ['error'],
  // unicorn/no-unnecessary-array-splice-count, unicorn/no-unnecessary-slice-end, unicorn/prefer-string-slice
  'unicorn/no-length-as-slice-end': ['error'],
  // eslint/no-magic-numbers, unicorn/no-unnecessary-array-flat-depth, unicorn/prefer-array-flat, unicorn/prefer-array-flat-map
  'unicorn/no-magic-array-flat-depth': ['error'],
  // node/no-process-env
  'unicorn/no-process-exit': ['error'],
  // eslint/prefer-exponentiation-operator
  'unicorn/prefer-modern-math-apis': ['error'],
  // import/no-amd, import/no-commonjs, typescript/no-require-imports, typescript/no-var-requires
  'unicorn/prefer-module': ['error'],
  // import/no-nodejs-modules
  'unicorn/prefer-node-protocol': ['error'],
  // eslint/radix, oxc/number-arg-out-of-range
  'unicorn/prefer-number-properties': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for Unicorn configured - Off By Default with customizations
 */
export const unicornStyleDummyRuleMap = {
  // promise/param-names, react/jsx-handler-names, typescript/use-unknown-in-catch-callback-variable, unicorn/prefer-optional-catch-binding
  'unicorn/catch-error-name': ['error'],
  // unicorn/prefer-structured-clone
  'unicorn/consistent-date-clone': ['error'],
  'unicorn/consistent-existence-index-check': ['error'],
  // eslint/no-nonoctal-decimal-escape, eslint/no-useless-escape, unicorn/escape-case, unicorn/no-hex-escape, unicorn/prefer-string-raw
  'unicorn/consistent-template-literal-escape': ['error'],
  // unicorn/error-message, unicorn/no-useless-error-capture-stack-trace, unicorn/prefer-type-error, unicorn/throw-new-error
  'unicorn/custom-error-definition': ['error'],
  'unicorn/empty-brace-spaces': ['error'],
  // unicorn/custom-error-definition, unicorn/no-useless-error-capture-stack-trace, unicorn/prefer-type-error, unicorn/throw-new-error
  'unicorn/error-message': ['error'],
  // unicorn/require-array-join-separator, unicorn/require-number-to-fixed-digits-argument
  'unicorn/explicit-timer-delay': ['off'],
  // react/jsx-filename-extension, vitest/consistent-test-filename
  'unicorn/filename-case': ['error'],
  // eslint/complexity, eslint/max-depth, eslint/max-nested-callbacks, react/jsx-max-depth, vitest/max-nested-describe
  'unicorn/max-nested-calls': ['off'],
  'unicorn/no-array-method-this-argument': ['error'],
  'unicorn/no-await-expression-member': ['error'],
  // eslint/no-alert, eslint/no-console, eslint/no-debugger
  'unicorn/no-console-spaces': ['error'],
  // eslint/no-nested-ternary, eslint/no-ternary, eslint/no-unneeded-ternary, unicorn/prefer-logical-operator-over-ternary, unicorn/prefer-ternary
  'unicorn/no-nested-ternary': ['error'],
  // eslint/no-undefined, unicorn/no-typeof-undefined, unicorn/no-useless-undefined
  'unicorn/no-null': ['off'],
  // eslint/prefer-destructuring
  'unicorn/no-unreadable-array-destructuring': ['error'],
  'unicorn/no-useless-collection-argument': ['error'],
  // eslint/prefer-numeric-literals, unicorn/number-literal-case, unicorn/numeric-separators-style, unicorn/prefer-bigint-literals
  'unicorn/no-zero-fractions': ['error'],
  // eslint/prefer-numeric-literals, unicorn/no-zero-fractions, unicorn/numeric-separators-style, unicorn/prefer-bigint-literals
  'unicorn/number-literal-case': ['error'],
  // eslint/prefer-numeric-literals, unicorn/no-zero-fractions, unicorn/number-literal-case, unicorn/prefer-bigint-literals
  'unicorn/numeric-separators-style': ['error'],
  'unicorn/prefer-array-index-of': ['error'],
  // eslint/prefer-numeric-literals, unicorn/no-zero-fractions, unicorn/number-literal-case, unicorn/numeric-separators-style
  'unicorn/prefer-bigint-literals': ['error'],
  // react/state-in-constructor, typescript/class-literal-property-style
  'unicorn/prefer-class-fields': ['error'],
  'unicorn/prefer-classlist-toggle': ['error'],
  // eslint/default-param-last, typescript/no-useless-default-assignment, unicorn/no-object-as-default-parameter
  'unicorn/prefer-default-parameters': ['error'],
  'unicorn/prefer-dom-node-text-content': ['error'],
  // oxc/no-barrel-file
  'unicorn/prefer-export-from': ['off'],
  // eslint/no-implicit-globals, eslint/no-restricted-globals, eslint/no-undef
  'unicorn/prefer-global-this': ['off'],
  // typescript/prefer-includes
  'unicorn/prefer-includes': ['error'],
  'unicorn/prefer-keyboard-event-key': ['error'],
  // eslint/logical-assignment-operators, eslint/no-nested-ternary, eslint/no-ternary, eslint/no-unneeded-ternary, typescript/prefer-nullish-coalescing, unicorn/no-nested-ternary, unicorn/prefer-ternary
  'unicorn/prefer-logical-operator-over-ternary': ['error'],
  // unicorn/prefer-dom-node-append, unicorn/prefer-dom-node-remove
  'unicorn/prefer-modern-dom-apis': ['error'],
  // unicorn/prefer-at
  'unicorn/prefer-negative-index': ['error'],
  'unicorn/prefer-object-from-entries': ['error'],
  // typescript/use-unknown-in-catch-callback-variable, unicorn/catch-error-name
  'unicorn/prefer-optional-catch-binding': ['error'],
  // eslint/no-useless-call, eslint/prefer-spread, unicorn/prefer-spread
  'unicorn/prefer-reflect-apply': ['error'],
  // unicorn/no-invalid-fetch-options
  'unicorn/prefer-response-static-json': ['error'],
  // eslint/no-useless-call, eslint/prefer-spread, unicorn/prefer-reflect-apply
  'unicorn/prefer-spread': ['error'],
  // eslint/no-nonoctal-decimal-escape, eslint/no-useless-escape, unicorn/consistent-template-literal-escape, unicorn/escape-case, unicorn/no-hex-escape
  'unicorn/prefer-string-raw': ['error'],
  'unicorn/prefer-string-trim-start-end': ['error'],
  // unicorn/consistent-date-clone
  'unicorn/prefer-structured-clone': ['error'],
  // eslint/no-nested-ternary, eslint/no-ternary, eslint/no-unneeded-ternary, unicorn/no-nested-ternary, unicorn/prefer-logical-operator-over-ternary
  'unicorn/prefer-ternary': ['off'],
  'unicorn/relative-url-style': ['off'],
  // unicorn/explicit-timer-delay, unicorn/require-number-to-fixed-digits-argument
  'unicorn/require-array-join-separator': ['error'],
  // import/no-empty-named-blocks, unicorn/require-module-specifiers
  'unicorn/require-module-attributes': ['error'],
  // eslint/no-case-declarations
  'unicorn/switch-case-braces': ['error'],
  // eslint/no-fallthrough
  'unicorn/switch-case-break-position': ['error'],
  'unicorn/text-encoding-identifier-case': ['error'],
  // eslint/no-throw-literal, oxc/missing-throw, typescript/only-throw-error, unicorn/custom-error-definition, unicorn/error-message, unicorn/no-useless-error-capture-stack-trace, unicorn/prefer-type-error
  'unicorn/throw-new-error': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for Unicorn configured - Error By Default with customizations
 */
export const unicornSuspiciousDummyRuleMap = {
  // eslint/no-inner-declarations, eslint/no-loop-func
  'unicorn/consistent-function-scoping': ['error'],
  // eslint/accessor-pairs, eslint/grouped-accessor-pairs, typescript/related-getter-setter-pairs
  'unicorn/no-accessor-recursion': ['error'],
  // eslint/no-array-constructor, oxc/uninvoked-array-callback, unicorn/no-new-array
  'unicorn/no-array-fill-with-reference-type': ['error'],
  // typescript/require-array-sort-compare, unicorn/no-array-sort
  'unicorn/no-array-reverse': ['error'],
  // typescript/require-array-sort-compare, unicorn/no-array-reverse
  'unicorn/no-array-sort': ['error'],
  'unicorn/no-confusing-array-with': ['error'],
  // eslint/valid-typeof, unicorn/no-instanceof-array, unicorn/no-typeof-undefined
  'unicorn/no-instanceof-builtins': ['error'],
  // unicorn/custom-error-definition, unicorn/error-message, unicorn/prefer-type-error, unicorn/throw-new-error
  'unicorn/no-useless-error-capture-stack-trace': ['error'],
  // unicorn/no-invalid-remove-event-listener, unicorn/prefer-event-target
  'unicorn/prefer-add-event-listener': ['error'],
  // import/no-empty-named-blocks, unicorn/require-module-attributes
  'unicorn/require-module-specifiers': ['error'],
  'unicorn/require-post-message-target-origin': ['error'],
} as const satisfies DummyRuleMap;

/**
 * Rule Map for Unicorn
 */
export const unicornRuleMap = {
  ...unicornCorrectnessDummyRuleMap,
  ...unicornPedanticDummyRuleMap,
  ...unicornPerfDummyRuleMap,
  ...unicornRestrictionDummyRuleMap,
  ...unicornStyleDummyRuleMap,
  ...unicornSuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
