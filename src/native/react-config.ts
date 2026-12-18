import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for React configured - Error By Default with customizations
 */
export const reactCorrectnessDummyRuleMap = {
  'react/error-boundaries': ['error'],
  // react/exhaustive-effect-dependencies, react/memo-dependencies
  'react/exhaustive-deps': ['error'],
  // react/no-string-refs, react/refs
  'react/forward-ref-uses-ref': ['error'],
  // eslint/no-global-assign
  'react/globals': ['error'],
  // react/no-direct-mutation-state
  'react/immutability': ['error'],
  // react/invariant, react/rule-suppression, react/syntax, react/todo, react/unsupported-syntax
  'react/incompatible-library': ['error'],
  // react/no-array-index-key
  'react/jsx-key': ['error'],
  // eslint/no-dupe-keys
  'react/jsx-no-duplicate-props': ['error'],
  // eslint/no-undef, react/react-in-jsx-scope
  'react/jsx-no-undef': ['error'],
  // react/jsx-props-no-spreading
  'react/jsx-props-no-spread-multi': ['error'],
  // react/no-danger-with-children, react/void-dom-elements-no-children
  'react/no-children-prop': ['off'],
  // react/no-children-prop, react/no-danger, react/void-dom-elements-no-children
  'react/no-danger-with-children': ['error'],
  // react/no-did-update-set-state, react/no-set-state, react/no-will-update-set-state
  'react/no-did-mount-set-state': ['error'],
  // react/no-did-mount-set-state, react/no-set-state, react/no-will-update-set-state
  'react/no-did-update-set-state': ['error'],
  // react/immutability
  'react/no-direct-mutation-state': ['error'],
  // react/no-is-mounted, react/no-render-return-value, react/no-unsafe
  'react/no-find-dom-node': ['error'],
  // react/no-find-dom-node, react/no-render-return-value, react/no-unsafe
  'react/no-is-mounted': ['error'],
  // react/no-find-dom-node, react/no-is-mounted, react/no-unsafe
  'react/no-render-return-value': ['error'],
  // react/forward-ref-uses-ref, react/refs
  'react/no-string-refs': ['error'],
  // oxc/no-this-in-exported-function, typescript/unbound-method
  'react/no-this-in-sfc': ['error'],
  // react/no-find-dom-node, react/no-is-mounted, react/no-render-return-value
  'react/no-unsafe': ['error'],
  // react/no-did-mount-set-state, react/no-did-update-set-state, react/no-set-state
  'react/no-will-update-set-state': ['error'],
  // react/use-memo, react/void-use-memo
  'react/preserve-manual-memoization': ['error'],
  'react/purity': ['error'],
  // react/forward-ref-uses-ref, react/no-string-refs
  'react/refs': ['error'],
  // react/no-deriving-state-in-effects, react/set-state-in-render
  'react/set-state-in-effect': ['error'],
  // react/no-deriving-state-in-effects, react/set-state-in-effect
  'react/set-state-in-render': ['error'],
  // react/no-unstable-nested-components
  'react/static-components': ['error'],
  // react/preserve-manual-memoization, react/void-use-memo
  'react/use-memo': ['error'],
  // react/no-children-prop, react/no-danger-with-children
  'react/void-dom-elements-no-children': ['error'],
  // react/preserve-manual-memoization, react/use-memo
  'react/void-use-memo': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for React configured - Off By Default with customizations
 */
export const reactNurseryDummyRuleMap = {
  'react/require-render-return': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for React configured - Off By Default with customizations
 */
export const reactPedanticDummyRuleMap = {
  // react/button-has-type, react/no-unknown-property, react/style-prop-object
  'react/checked-requires-onchange-or-readonly': ['error'],
  'react/display-name': ['off'],
  // react/iframe-missing-sandbox
  'react/jsx-no-target-blank': ['error'],
  // react/jsx-fragments
  'react/jsx-no-useless-fragment': ['error', { allowExpressions: true }],
  // react/jsx-curly-brace-presence, react/jsx-no-comment-textnodes, react/jsx-no-literals
  'react/no-unescaped-entities': ['error'],
  // react/hooks
  'react/rules-of-hooks': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for React configured - Error By Default with customizations
 */
export const reactPerfDummyRuleMap = {
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-function-as-prop, react-perf/jsx-no-new-object-as-prop, react/no-object-type-as-default-prop
  'react/jsx-no-constructed-context-values': ['error'],
  // react/jsx-key
  'react/no-array-index-key': ['error'],
  // react/set-state-in-effect, react/set-state-in-render
  'react/no-deriving-state-in-effects': ['error'],
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-function-as-prop, react-perf/jsx-no-new-object-as-prop, react/jsx-no-constructed-context-values
  'react/no-object-type-as-default-prop': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for React configured - Off By Default with customizations
 */
export const reactRestrictionDummyRuleMap = {
  // react/checked-requires-onchange-or-readonly, react/no-unknown-property, react/style-prop-object
  'react/button-has-type': ['error'],
  // react/forbid-dom-props, react/forbid-elements
  'react/forbid-component-props': ['off'],
  // react/forbid-component-props, react/forbid-elements
  'react/forbid-dom-props': ['off'],
  // react/forbid-component-props, react/forbid-dom-props
  'react/forbid-elements': ['off'],
  // react/incompatible-library, react/rule-suppression, react/syntax, react/todo, react/unsupported-syntax
  'react/invariant': ['warn'],
  // unicorn/filename-case, vitest/consistent-test-filename
  'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
  // react/jsx-curly-brace-presence, react/jsx-no-comment-textnodes, react/no-unescaped-entities
  'react/jsx-no-literals': ['error'],
  // react/no-react-children
  'react/no-clone-element': ['error'],
  // react/no-danger-with-children
  'react/no-danger': ['error'],
  // eslint/max-classes-per-file, react/only-export-components
  'react/no-multi-comp': ['off'],
  // react/no-clone-element
  'react/no-react-children': ['error'],
  // react/button-has-type, react/checked-requires-onchange-or-readonly, react/style-prop-object
  'react/no-unknown-property': ['error'],
  // react/no-multi-comp
  'react/only-export-components': [
    'error',
    { customHOCs: ['createFileRoute', 'createRootRouteWithContext', 'createRootRoute'] },
  ],
  // react/function-component-definition, react/prefer-es6-class
  'react/prefer-function-component': ['error'],
  // react/incompatible-library, react/invariant, react/syntax, react/todo, react/unsupported-syntax, typescript/ban-ts-comment, typescript/ban-tslint-comment, typescript/prefer-ts-expect-error, unicorn/no-abusive-eslint-disable
  'react/rule-suppression': ['error'],
  // react/incompatible-library, react/invariant, react/rule-suppression, react/todo, react/unsupported-syntax
  'react/syntax': ['error'],
  // react/incompatible-library, react/invariant, react/rule-suppression, react/syntax, react/unsupported-syntax
  'react/todo': ['error'],
  // react/incompatible-library, react/invariant, react/rule-suppression, react/syntax, react/todo
  'react/unsupported-syntax': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for React configured - Off By Default with customizations
 */
export const reactStyleDummyRuleMap = {
  // eslint/func-style, eslint/prefer-arrow-callback, react/prefer-es6-class, react/prefer-function-component
  'react/function-component-definition': ['off'],
  'react/hook-use-state': ['error'],
  'react/jsx-boolean-value': ['error', 'always'],
  // react/jsx-no-comment-textnodes, react/jsx-no-literals, react/no-unescaped-entities
  'react/jsx-curly-brace-presence': ['error', { children: 'always', propElementValues: 'always', props: 'ignore' }],
  // react/jsx-no-useless-fragment
  'react/jsx-fragments': ['error', 'syntax'],
  // promise/param-names, unicorn/catch-error-name
  'react/jsx-handler-names': ['off'],
  // eslint/complexity, eslint/max-depth, eslint/max-nested-callbacks, unicorn/max-nested-calls, vitest/max-nested-describe
  'react/jsx-max-depth': ['off'],
  // eslint/new-cap, react/capitalized-calls
  'react/jsx-pascal-case': ['error'],
  // react/jsx-props-no-spread-multi
  'react/jsx-props-no-spreading': ['off'],
  'react/no-redundant-should-component-update': ['off'],
  // react/no-did-mount-set-state, react/no-did-update-set-state, react/no-will-update-set-state
  'react/no-set-state': ['off'],
  // react/function-component-definition, react/prefer-function-component
  'react/prefer-es6-class': ['off'],
  'react/self-closing-comp': ['error'],
  // typescript/class-literal-property-style, unicorn/prefer-class-fields
  'react/state-in-constructor': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for React configured - Error By Default with customizations
 */
export const reactSuspiciousDummyRuleMap = {
  // eslint/new-cap, react/jsx-pascal-case
  'react/capitalized-calls': ['error'],
  // react/exhaustive-deps, react/memo-dependencies
  'react/exhaustive-effect-dependencies': ['error'],
  // react/rules-of-hooks
  'react/hooks': ['error'],
  // jsx-a11y/iframe-has-title, react/jsx-no-target-blank
  'react/iframe-missing-sandbox': ['error'],
  // react/jsx-curly-brace-presence, react/jsx-no-literals, react/no-unescaped-entities
  'react/jsx-no-comment-textnodes': ['off'],
  // eslint/no-script-url, jsx-a11y/anchor-is-valid
  'react/jsx-no-script-url': ['error'],
  // react/exhaustive-deps, react/exhaustive-effect-dependencies
  'react/memo-dependencies': ['error'],
  'react/no-namespace': ['error'],
  // react/static-components
  'react/no-unstable-nested-components': ['error'],
  // eslint/no-undef, react/jsx-no-undef
  'react/react-in-jsx-scope': ['off'],
  // react/button-has-type, react/checked-requires-onchange-or-readonly, react/no-unknown-property
  'react/style-prop-object': ['error'],
} as const satisfies DummyRuleMap;

/**
 * Rule Map for React
 */
export const reactRuleMap = {
  ...reactCorrectnessDummyRuleMap,
  ...reactPedanticDummyRuleMap,
  ...reactPerfDummyRuleMap,
  ...reactRestrictionDummyRuleMap,
  ...reactStyleDummyRuleMap,
  ...reactSuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
