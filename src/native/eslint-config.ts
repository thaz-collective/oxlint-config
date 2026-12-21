import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for ESLint configured - Error By Default with customizations
 */
export const eslintCorrectnessDummyRuleMap: DummyRuleMap = {
  // eslint/no-this-before-super
  'eslint/constructor-super': ['error'],
  // eslint/no-unmodified-loop-condition, eslint/no-unreachable-loop
  'eslint/for-direction': ['error'],
  // eslint/array-callback-return, eslint/no-setter-return, promise/always-return, typescript/consistent-return
  'eslint/getter-return': ['error'],
  // eslint/no-promise-executor-return, promise/no-multiple-resolved
  'eslint/no-async-promise-executor': ['error'],
  // eslint/no-iterator, eslint/no-proto, eslint/no-with
  'eslint/no-caller': ['error'],
  // eslint/no-const-assign, eslint/no-ex-assign, eslint/no-func-assign, eslint/no-global-assign, eslint/no-import-assign
  'eslint/no-class-assign': ['error'],
  // eslint/use-isnan
  'eslint/no-compare-neg-zero': ['error'],
  // eslint/no-multi-assign, eslint/no-return-assign
  'eslint/no-cond-assign': ['error'],
  // eslint/no-class-assign, eslint/no-ex-assign, eslint/no-func-assign, eslint/no-global-assign, eslint/no-import-assign
  'eslint/no-const-assign': ['error'],
  // eslint/no-constant-condition, oxc/bad-object-literal-comparison, typescript/no-unnecessary-condition
  'eslint/no-constant-binary-expression': ['error'],
  // eslint/no-constant-binary-expression, oxc/bad-object-literal-comparison, typescript/no-unnecessary-condition
  'eslint/no-constant-condition': ['error'],
  // eslint/no-empty-character-class, eslint/no-invalid-regexp, eslint/no-misleading-character-class, eslint/no-useless-backreference
  'eslint/no-control-regex': ['error'],
  // eslint/no-alert, eslint/no-console, unicorn/no-console-spaces
  'eslint/no-debugger': ['error'],
  // typescript/no-array-delete, typescript/no-dynamic-delete
  'eslint/no-delete-var': ['error'],
  'eslint/no-dupe-class-members': ['error'],
  // eslint/no-duplicate-case, oxc/branches-sharing-code, unicorn/no-useless-switch-case
  'eslint/no-dupe-else-if': ['error'],
  // react/jsx-no-duplicate-props
  'eslint/no-dupe-keys': ['error'],
  // eslint/no-dupe-else-if, oxc/branches-sharing-code, unicorn/no-useless-switch-case
  'eslint/no-duplicate-case': ['error'],
  // eslint/no-control-regex, eslint/no-invalid-regexp, eslint/no-misleading-character-class, eslint/no-useless-backreference
  'eslint/no-empty-character-class': ['error'],
  'eslint/no-empty-pattern': [
    'error',
    {
      allowObjectPatternsAsParameters: true,
    },
  ],
  'eslint/no-empty-static-block': ['error'],
  // eslint/no-implied-eval, eslint/no-new-func, typescript/no-implied-eval
  'eslint/no-eval': ['error'],
  // eslint/no-class-assign, eslint/no-const-assign, eslint/no-func-assign, eslint/no-global-assign, eslint/no-import-assign
  'eslint/no-ex-assign': ['error'],
  // typescript/no-unnecessary-boolean-literal-compare, typescript/strict-boolean-expressions
  'eslint/no-extra-boolean-cast': ['error'],
  // eslint/no-class-assign, eslint/no-const-assign, eslint/no-ex-assign, eslint/no-global-assign, eslint/no-import-assign
  'eslint/no-func-assign': ['error'],
  // eslint/no-class-assign, eslint/no-const-assign, eslint/no-ex-assign, eslint/no-func-assign, eslint/no-import-assign, react/globals
  'eslint/no-global-assign': ['error'],
  // eslint/no-class-assign, eslint/no-const-assign, eslint/no-ex-assign, eslint/no-func-assign, eslint/no-global-assign
  'eslint/no-import-assign': ['error'],
  // eslint/no-control-regex, eslint/no-empty-character-class, eslint/no-misleading-character-class, eslint/no-useless-backreference
  'eslint/no-invalid-regexp': ['error'],
  // eslint/unicode-bom
  'eslint/no-irregular-whitespace': ['error'],
  // eslint/no-caller, eslint/no-proto, eslint/no-with
  'eslint/no-iterator': ['error'],
  'eslint/no-loss-of-precision': ['error'],
  // eslint/no-control-regex, eslint/no-empty-character-class, eslint/no-invalid-regexp, eslint/no-useless-backreference
  'eslint/no-misleading-character-class': ['error'],
  // eslint/no-new-wrappers, eslint/no-obj-calls, typescript/no-wrapper-object-types, unicorn/new-for-builtins
  'eslint/no-new-native-nonconstructor': ['error'],
  // eslint/no-useless-escape, unicorn/consistent-template-literal-escape, unicorn/escape-case, unicorn/no-hex-escape, unicorn/prefer-string-raw
  'eslint/no-nonoctal-decimal-escape': ['error'],
  // eslint/no-new-native-nonconstructor
  'eslint/no-obj-calls': ['error'],
  'eslint/no-self-assign': ['error'],
  // eslint/getter-return
  'eslint/no-setter-return': ['error'],
  // eslint/no-redeclare, eslint/no-shadow, typescript/no-unsafe-declaration-merging
  'eslint/no-shadow-restricted-names': ['error'],
  'eslint/no-sparse-arrays': ['error'],
  // eslint/constructor-super
  'eslint/no-this-before-super': ['error'],
  // eslint/no-unused-vars, eslint/no-useless-assignment, oxc/only-used-in-recursion
  'eslint/no-unassigned-vars': ['error'],
  'eslint/no-unreachable': ['error'],
  // promise/no-return-in-finally
  'eslint/no-unsafe-finally': ['error'],
  // unicorn/no-negation-in-equality-check
  'eslint/no-unsafe-negation': ['error'],
  // oxc/no-optional-chaining, typescript/no-non-null-asserted-optional-chain, typescript/prefer-optional-chain
  'eslint/no-unsafe-optional-chaining': ['error'],
  'eslint/no-unused-expressions': ['error'],
  // eslint/no-extra-label, eslint/no-label-var, eslint/no-labels
  'eslint/no-unused-labels': ['error'],
  'eslint/no-unused-private-class-members': ['error'],
  // eslint/no-unassigned-vars, eslint/no-useless-assignment, oxc/only-used-in-recursion
  'eslint/no-unused-vars': ['error'],
  // eslint/no-control-regex, eslint/no-empty-character-class, eslint/no-invalid-regexp, eslint/no-misleading-character-class
  'eslint/no-useless-backreference': ['error'],
  // eslint/preserve-caught-error
  'eslint/no-useless-catch': ['error'],
  // eslint/no-nonoctal-decimal-escape, unicorn/consistent-template-literal-escape, unicorn/escape-case, unicorn/no-hex-escape, unicorn/prefer-string-raw
  'eslint/no-useless-escape': ['error'],
  // eslint/no-useless-computed-key, eslint/object-shorthand
  'eslint/no-useless-rename': ['error'],
  // eslint/no-caller, eslint/no-iterator, eslint/no-proto
  'eslint/no-with': ['error'],
  'eslint/require-yield': ['error'],
  // eslint/no-compare-neg-zero
  'eslint/use-isnan': ['error'],
  // unicorn/no-instanceof-array, unicorn/no-instanceof-builtins, unicorn/no-typeof-undefined
  'eslint/valid-typeof': ['error'],
} as const;

/**
 * All Nursery Rule Map for ESLint configured - Off By Default with customizations
 */
export const eslintNurseryDummyRuleMap: DummyRuleMap = {
  // eslint/id-denylist, eslint/no-restricted-globals, eslint/no-restricted-imports, eslint/no-restricted-properties, typescript/no-restricted-types
  'eslint/no-restricted-exports': ['off'],
  // eslint/no-implicit-globals, eslint/no-restricted-globals, react/jsx-no-undef, react/react-in-jsx-scope, unicorn/prefer-global-this
  'eslint/no-undef': ['off'],
  // eslint/for-direction, eslint/no-unmodified-loop-condition
  'eslint/no-unreachable-loop': ['off'],
  // eslint/no-unassigned-vars, eslint/no-unused-vars, oxc/only-used-in-recursion
  'eslint/no-useless-assignment': ['off'],
} as const;

/**
 * All Pedantic Rule Map for ESLint configured - Off By Default with customizations
 */
export const eslintPedanticDummyRuleMap: DummyRuleMap = {
  // eslint/grouped-accessor-pairs, typescript/related-getter-setter-pairs, unicorn/no-accessor-recursion
  'eslint/accessor-pairs': ['error'],
  // eslint/getter-return, promise/always-return, typescript/consistent-return
  'eslint/array-callback-return': ['error'],
  // eslint/no-eq-null
  'eslint/eqeqeq': ['error'],
  // eslint/max-lines, eslint/max-lines-per-function, eslint/max-params, eslint/max-statements, import/max-dependencies, react/no-multi-comp, vitest/max-expects
  'eslint/max-classes-per-file': ['off'],
  // eslint/complexity, eslint/max-nested-callbacks, react/jsx-max-depth, unicorn/max-nested-calls, vitest/max-nested-describe
  'eslint/max-depth': ['off'],
  // eslint/max-classes-per-file, eslint/max-lines-per-function, eslint/max-params, eslint/max-statements, import/max-dependencies, vitest/max-expects
  'eslint/max-lines': ['off'],
  // eslint/max-classes-per-file, eslint/max-lines, eslint/max-params, eslint/max-statements, import/max-dependencies, vitest/max-expects
  'eslint/max-lines-per-function': ['off'],
  // eslint/complexity, eslint/max-depth, react/jsx-max-depth, unicorn/max-nested-calls, vitest/max-nested-describe
  'eslint/max-nested-callbacks': ['off'],
  // oxc/uninvoked-array-callback, unicorn/no-array-fill-with-reference-type, unicorn/no-new-array
  'eslint/no-array-constructor': ['error'],
  // unicorn/switch-case-braces
  'eslint/no-case-declarations': ['error'],
  'eslint/no-constructor-return': ['error'],
  'eslint/no-else-return': ['error'],
  // unicorn/switch-case-break-position
  'eslint/no-fallthrough': ['error'],
  // eslint/capitalized-comments, eslint/no-warning-comments
  'eslint/no-inline-comments': ['error'],
  // eslint/no-loop-func, unicorn/consistent-function-scoping
  'eslint/no-inner-declarations': ['error'],
  // unicorn/no-lonely-if
  'eslint/no-lonely-if': ['error'],
  // eslint/no-inner-declarations, unicorn/consistent-function-scoping
  'eslint/no-loop-func': ['error'],
  // unicorn/no-negated-condition
  'eslint/no-negated-condition': ['error'],
  // eslint/no-new-native-nonconstructor, typescript/no-wrapper-object-types, unicorn/new-for-builtins
  'eslint/no-new-wrappers': ['error'],
  'eslint/no-object-constructor': ['error'],
  // eslint/no-async-promise-executor, promise/no-multiple-resolved
  'eslint/no-promise-executor-return': ['error'],
  // eslint/guard-for-in, eslint/prefer-object-has-own
  'eslint/no-prototype-builtins': ['error'],
  // eslint/no-shadow, eslint/no-shadow-restricted-names, typescript/no-unsafe-declaration-merging
  'eslint/no-redeclare': ['error'],
  // oxc/bad-comparison-sequence, oxc/const-comparisons, oxc/double-comparisons
  'eslint/no-self-compare': ['error'],
  // oxc/missing-throw, typescript/only-throw-error, unicorn/throw-new-error
  'eslint/no-throw-literal': ['off'],
  'eslint/no-useless-return': ['error'],
  // eslint/capitalized-comments, eslint/no-inline-comments
  'eslint/no-warning-comments': ['off'],
  // typescript/prefer-promise-reject-errors
  'eslint/prefer-promise-reject-errors': ['error'],
  // oxc/number-arg-out-of-range, unicorn/prefer-number-properties
  'eslint/radix': ['error'],
  // typescript/promise-function-async, typescript/require-await
  'eslint/require-await': ['off'],
  // eslint/no-div-regex, eslint/no-regex-spaces, eslint/prefer-named-capture-group, eslint/prefer-regex-literals
  'eslint/require-unicode-regexp': ['off'],
  // eslint/init-declarations, eslint/one-var
  'eslint/sort-vars': ['off'],
  'eslint/symbol-description': ['error'],
} as const;

/**
 * All Perf Rule Map for ESLint configured - Error By Default with customizations
 */
export const eslintPerformanceDummyRuleMap: DummyRuleMap = {
  'eslint/no-await-in-loop': ['error'],
  // eslint/prefer-spread, unicorn/prefer-reflect-apply, unicorn/prefer-spread
  'eslint/no-useless-call': ['error'],
} as const;

/**
 * All Restriction Rule Map for ESLint configured - Off By Default with customizations
 */
export const eslintRestrictionDummyRuleMap: DummyRuleMap = {
  'eslint/class-methods-use-this': ['off'],
  // eslint/max-depth, eslint/max-nested-callbacks, react/jsx-max-depth, unicorn/max-nested-calls, vitest/max-nested-describe
  'eslint/complexity': ['off'],
  // eslint/default-case-last, typescript/switch-exhaustiveness-check
  'eslint/default-case': ['off'],
  // eslint/no-console, eslint/no-debugger, unicorn/no-console-spaces
  'eslint/no-alert': ['off'],
  // oxc/bad-bitwise-operator, unicorn/prefer-math-trunc
  'eslint/no-bitwise': ['off'],
  // eslint/no-alert, eslint/no-debugger, unicorn/no-console-spaces
  'eslint/no-console': ['off'],
  // eslint/no-regex-spaces, eslint/prefer-named-capture-group, eslint/prefer-regex-literals, eslint/require-unicode-regexp
  'eslint/no-div-regex': ['off'],
  'eslint/no-empty': ['off'],
  'eslint/no-empty-function': ['off'],
  // eslint/eqeqeq
  'eslint/no-eq-null': ['off'],
  // eslint/no-restricted-globals, eslint/no-undef, unicorn/prefer-global-this
  'eslint/no-implicit-globals': ['off'],
  'eslint/no-param-reassign': ['off'],
  'eslint/no-plusplus': ['off'],
  // eslint/no-caller, eslint/no-iterator, eslint/no-with
  'eslint/no-proto': ['off'],
  // eslint/no-div-regex, eslint/prefer-named-capture-group, eslint/prefer-regex-literals, eslint/require-unicode-regexp
  'eslint/no-regex-spaces': ['off'],
  // eslint/id-denylist, eslint/no-implicit-globals, eslint/no-restricted-exports, eslint/no-restricted-imports, eslint/no-restricted-properties, eslint/no-undef, typescript/no-restricted-types, unicorn/prefer-global-this
  'eslint/no-restricted-globals': ['off'],
  // eslint/id-denylist, eslint/no-restricted-exports, eslint/no-restricted-globals, eslint/no-restricted-properties, import/no-absolute-path, import/no-nodejs-modules, import/no-relative-parent-imports, import/no-webpack-loader-syntax, typescript/no-restricted-types
  'eslint/no-restricted-imports': ['off'],
  // eslint/id-denylist, eslint/no-restricted-exports, eslint/no-restricted-globals, eslint/no-restricted-imports, typescript/no-restricted-types
  'eslint/no-restricted-properties': ['off'],
  'eslint/no-sequences': ['off'],
  // unicorn/no-null, unicorn/no-typeof-undefined, unicorn/no-useless-undefined
  'eslint/no-undefined': ['off'],
  'eslint/no-use-before-define': ['off'],
  // eslint/block-scoped-var, eslint/vars-on-top
  'eslint/no-var': ['off'],
  // typescript/no-meaningless-void-operator
  'eslint/no-void': ['off'],
  // eslint/no-irregular-whitespace
  'eslint/unicode-bom': ['off'],
} as const;

/**
 * All Style Rule Map for ESLint configured - Off By Default with customizations
 */
export const eslintStyleDummyRuleMap: DummyRuleMap = {
  'eslint/arrow-body-style': ['off'],
  // eslint/no-inline-comments, eslint/no-warning-comments
  'eslint/capitalized-comments': ['off'],
  'eslint/curly': ['error'],
  // eslint/default-case, typescript/switch-exhaustiveness-check
  'eslint/default-case-last': ['error'],
  // typescript/no-useless-default-assignment, unicorn/no-object-as-default-parameter, unicorn/prefer-default-parameters
  'eslint/default-param-last': ['error'],
  // eslint/func-names
  'eslint/func-name-matching': ['off'],
  // eslint/func-name-matching
  'eslint/func-names': ['error'],
  // eslint/prefer-arrow-callback, react/function-component-definition
  'eslint/func-style': ['off'],
  // eslint/accessor-pairs, typescript/related-getter-setter-pairs, unicorn/no-accessor-recursion
  'eslint/grouped-accessor-pairs': ['error'],
  // eslint/no-prototype-builtins, eslint/prefer-object-has-own
  'eslint/guard-for-in': ['error'],
  // eslint/id-length, eslint/id-match, eslint/no-restricted-exports, eslint/no-restricted-globals, eslint/no-restricted-imports, eslint/no-restricted-properties, eslint/no-underscore-dangle, typescript/no-restricted-types
  'eslint/id-denylist': ['off'],
  // eslint/id-denylist, eslint/id-match, eslint/no-underscore-dangle
  'eslint/id-length': ['off'],
  // eslint/id-denylist, eslint/id-length, eslint/no-underscore-dangle
  'eslint/id-match': ['off'],
  // eslint/one-var, eslint/sort-vars
  'eslint/init-declarations': ['off'],
  // eslint/operator-assignment, oxc/misrefactored-assign-op, typescript/prefer-nullish-coalescing, unicorn/prefer-logical-operator-over-ternary
  'eslint/logical-assignment-operators': ['off'],
  // eslint/max-classes-per-file, eslint/max-lines, eslint/max-lines-per-function, eslint/max-statements, import/max-dependencies, vitest/max-expects
  'eslint/max-params': ['off'],
  // eslint/max-classes-per-file, eslint/max-lines, eslint/max-lines-per-function, eslint/max-params, import/max-dependencies, vitest/max-expects
  'eslint/max-statements': ['off'],
  // react/capitalized-calls, react/jsx-pascal-case
  'eslint/new-cap': ['error'],
  'eslint/no-continue': ['off'],
  // import/no-duplicates
  'eslint/no-duplicate-imports': ['off'],
  // eslint/no-label-var, eslint/no-labels, eslint/no-unused-labels
  'eslint/no-extra-label': ['error'],
  // typescript/no-unnecessary-type-conversion, unicorn/prefer-native-coercion-functions, unicorn/prefer-number-coercion
  'eslint/no-implicit-coercion': ['error'],
  // eslint/no-extra-label, eslint/no-labels, eslint/no-unused-labels
  'eslint/no-label-var': ['error'],
  // eslint/no-extra-label, eslint/no-label-var, eslint/no-unused-labels
  'eslint/no-labels': ['off'],
  'eslint/no-lone-blocks': ['error'],
  // unicorn/no-magic-array-flat-depth
  'eslint/no-magic-numbers': ['off'],
  // eslint/no-cond-assign, eslint/no-return-assign
  'eslint/no-multi-assign': ['error'],
  'eslint/no-multi-str': ['off'],
  // eslint/no-ternary, eslint/no-unneeded-ternary, unicorn/no-nested-ternary, unicorn/prefer-logical-operator-over-ternary, unicorn/prefer-ternary
  'eslint/no-nested-ternary': ['error'],
  // eslint/no-eval, eslint/no-implied-eval, typescript/no-implied-eval
  'eslint/no-new-func': ['error'],
  // eslint/no-cond-assign, eslint/no-multi-assign
  'eslint/no-return-assign': ['error'],
  // jsx-a11y/anchor-is-valid, react/jsx-no-script-url
  'eslint/no-script-url': ['error'],
  'eslint/no-template-curly-in-string': ['error'],
  // eslint/no-nested-ternary, eslint/no-unneeded-ternary, unicorn/no-nested-ternary, unicorn/prefer-logical-operator-over-ternary, unicorn/prefer-ternary
  'eslint/no-ternary': ['warn'],
  // eslint/no-useless-rename, eslint/object-shorthand
  'eslint/no-useless-computed-key': ['error'],
  // eslint/no-useless-computed-key, eslint/no-useless-rename
  'eslint/object-shorthand': ['off'],
  // eslint/init-declarations, eslint/sort-vars
  'eslint/one-var': ['off'],
  // eslint/logical-assignment-operators, oxc/misrefactored-assign-op
  'eslint/operator-assignment': ['error'],
  // eslint/func-style, react/function-component-definition
  'eslint/prefer-arrow-callback': ['error'],
  'eslint/prefer-const': ['error'],
  // unicorn/no-unreadable-array-destructuring
  'eslint/prefer-destructuring': ['error'],
  // unicorn/prefer-modern-math-apis
  'eslint/prefer-exponentiation-operator': ['error'],
  // eslint/no-div-regex, eslint/no-regex-spaces, eslint/prefer-regex-literals, eslint/require-unicode-regexp
  'eslint/prefer-named-capture-group': ['error'],
  // unicorn/no-zero-fractions, unicorn/number-literal-case, unicorn/numeric-separators-style, unicorn/prefer-bigint-literals
  'eslint/prefer-numeric-literals': ['error'],
  // eslint/guard-for-in, eslint/no-prototype-builtins
  'eslint/prefer-object-has-own': ['error'],
  // oxc/no-rest-spread-properties, typescript/no-misused-spread
  'eslint/prefer-object-spread': ['error'],
  // eslint/no-div-regex, eslint/no-regex-spaces, eslint/prefer-named-capture-group, eslint/require-unicode-regexp
  'eslint/prefer-regex-literals': ['error'],
  // oxc/bad-array-method-on-arguments
  'eslint/prefer-rest-params': ['error'],
  // eslint/no-useless-call, unicorn/prefer-reflect-apply, unicorn/prefer-spread
  'eslint/prefer-spread': ['error'],
  // eslint/no-useless-concat
  'eslint/prefer-template': ['error'],
  // import/first, import/newline-after-import
  'eslint/sort-imports': ['off'],
  'eslint/sort-keys': ['off'],
  // eslint/block-scoped-var, eslint/no-var
  'eslint/vars-on-top': ['off'],
  'eslint/yoda': ['error', 'never', { exceptRange: true, onlyEquality: true }],
} as const;

/**
 * All Suspicious Rule Map for ESLint configured - Error By Default with customizations
 */
export const eslintSuspiciousDummyRuleMap: DummyRuleMap = {
  // eslint/no-var, eslint/vars-on-top
  'eslint/block-scoped-var': ['error'],
  'eslint/no-extend-native': ['error'],
  'eslint/no-extra-bind': ['error'],
  // eslint/no-eval, eslint/no-new-func, typescript/no-implied-eval
  'eslint/no-implied-eval': ['error'],
  'eslint/no-new': ['error'],
  // eslint/no-redeclare, eslint/no-shadow-restricted-names, typescript/no-unsafe-declaration-merging
  'eslint/no-shadow': ['error'],
  // eslint/id-denylist, eslint/id-length, eslint/id-match
  'eslint/no-underscore-dangle': ['error'],
  'eslint/no-unexpected-multiline': ['error'],
  // eslint/for-direction, eslint/no-unreachable-loop
  'eslint/no-unmodified-loop-condition': ['error'],
  // eslint/no-nested-ternary, eslint/no-ternary, unicorn/no-nested-ternary, unicorn/prefer-logical-operator-over-ternary, unicorn/prefer-ternary
  'eslint/no-unneeded-ternary': ['error'],
  // eslint/prefer-template, typescript/no-unnecessary-template-expression
  'eslint/no-useless-concat': ['error'],
  // typescript/no-unnecessary-parameter-property-assignment, typescript/parameter-properties
  'eslint/no-useless-constructor': ['error'],
  // eslint/no-useless-catch
  'eslint/preserve-caught-error': ['error'],
} as const;

/**
 * Rule Map for ESLint
 */
export const eslintDummyRuleMap: DummyRuleMap = {
  ...eslintCorrectnessDummyRuleMap,
  ...eslintPedanticDummyRuleMap,
  ...eslintPerformanceDummyRuleMap,
  ...eslintRestrictionDummyRuleMap,
  ...eslintStyleDummyRuleMap,
  ...eslintSuspiciousDummyRuleMap,
} as const;
