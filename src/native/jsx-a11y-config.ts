import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for jsx-a11y configured - Error By Default with customizations
 */
export const jsxA11yCorrectnessDummyRuleMap = {
  // jsx-a11y/img-redundant-alt
  'jsx-a11y/alt-text': ['error'],
  // jsx-a11y/anchor-ambiguous-text, jsx-a11y/anchor-is-valid, jsx-a11y/heading-has-content
  'jsx-a11y/anchor-has-content': ['error'],
  // eslint/no-script-url, jsx-a11y/anchor-ambiguous-text, jsx-a11y/anchor-has-content, react/jsx-no-script-url
  'jsx-a11y/anchor-is-valid': ['error'],
  // jsx-a11y/no-noninteractive-tabindex, jsx-a11y/tabindex-no-positive
  'jsx-a11y/aria-activedescendant-has-tabindex': ['error'],
  // jsx-a11y/aria-proptypes, jsx-a11y/aria-unsupported-elements, jsx-a11y/role-has-required-aria-props, jsx-a11y/role-supports-aria-props
  'jsx-a11y/aria-props': ['error'],
  // jsx-a11y/aria-props, jsx-a11y/aria-unsupported-elements, jsx-a11y/role-has-required-aria-props, jsx-a11y/role-supports-aria-props
  'jsx-a11y/aria-proptypes': ['error'],
  // jsx-a11y/no-interactive-element-to-noninteractive-role, jsx-a11y/no-noninteractive-element-to-interactive-role, jsx-a11y/no-redundant-roles, jsx-a11y/prefer-tag-over-role
  'jsx-a11y/aria-role': ['error'],
  // jsx-a11y/aria-props, jsx-a11y/aria-proptypes, jsx-a11y/role-has-required-aria-props, jsx-a11y/role-supports-aria-props
  'jsx-a11y/aria-unsupported-elements': ['error'],
  'jsx-a11y/autocomplete-valid': ['error'],
  // jsx-a11y/mouse-events-have-key-events
  'jsx-a11y/click-events-have-key-events': ['error'],
  // jsx-a11y/label-has-associated-control
  'jsx-a11y/control-has-associated-label': ['error'],
  // jsx-a11y/anchor-has-content
  'jsx-a11y/heading-has-content': ['error'],
  // jsx-a11y/lang
  'jsx-a11y/html-has-lang': ['error'],
  // react/iframe-missing-sandbox
  'jsx-a11y/iframe-has-title': ['error'],
  // jsx-a11y/alt-text
  'jsx-a11y/img-redundant-alt': ['error'],
  // jsx-a11y/no-aria-hidden-on-focusable, jsx-a11y/no-autofocus, jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-static-element-interactions
  'jsx-a11y/interactive-supports-focus': ['error'],
  // jsx-a11y/control-has-associated-label
  'jsx-a11y/label-has-associated-control': ['error'],
  // jsx-a11y/html-has-lang
  'jsx-a11y/lang': ['error'],
  'jsx-a11y/media-has-caption': ['error'],
  // jsx-a11y/click-events-have-key-events
  'jsx-a11y/mouse-events-have-key-events': ['error'],
  'jsx-a11y/no-access-key': ['error'],
  // jsx-a11y/interactive-supports-focus, jsx-a11y/no-autofocus
  'jsx-a11y/no-aria-hidden-on-focusable': ['error'],
  // jsx-a11y/interactive-supports-focus, jsx-a11y/no-aria-hidden-on-focusable
  'jsx-a11y/no-autofocus': ['error'],
  'jsx-a11y/no-distracting-elements': ['error'],
  // jsx-a11y/aria-role, jsx-a11y/no-noninteractive-element-to-interactive-role, jsx-a11y/no-redundant-roles, jsx-a11y/prefer-tag-over-role
  'jsx-a11y/no-interactive-element-to-noninteractive-role': ['error'],
  // jsx-a11y/interactive-supports-focus, jsx-a11y/no-static-element-interactions
  'jsx-a11y/no-noninteractive-element-interactions': ['error'],
  // jsx-a11y/aria-role, jsx-a11y/no-interactive-element-to-noninteractive-role, jsx-a11y/no-redundant-roles, jsx-a11y/prefer-tag-over-role
  'jsx-a11y/no-noninteractive-element-to-interactive-role': ['error'],
  // jsx-a11y/aria-activedescendant-has-tabindex, jsx-a11y/tabindex-no-positive
  'jsx-a11y/no-noninteractive-tabindex': ['error'],
  // jsx-a11y/aria-role, jsx-a11y/no-interactive-element-to-noninteractive-role, jsx-a11y/no-noninteractive-element-to-interactive-role, jsx-a11y/prefer-tag-over-role
  'jsx-a11y/no-redundant-roles': ['error'],
  // jsx-a11y/interactive-supports-focus, jsx-a11y/no-noninteractive-element-interactions
  'jsx-a11y/no-static-element-interactions': ['error'],
  // jsx-a11y/aria-role, jsx-a11y/no-interactive-element-to-noninteractive-role, jsx-a11y/no-noninteractive-element-to-interactive-role, jsx-a11y/no-redundant-roles
  'jsx-a11y/prefer-tag-over-role': ['error'],
  // jsx-a11y/aria-props, jsx-a11y/aria-proptypes, jsx-a11y/aria-unsupported-elements, jsx-a11y/role-supports-aria-props
  'jsx-a11y/role-has-required-aria-props': ['error'],
  // jsx-a11y/aria-props, jsx-a11y/aria-proptypes, jsx-a11y/aria-unsupported-elements, jsx-a11y/role-has-required-aria-props
  'jsx-a11y/role-supports-aria-props': ['error'],
  'jsx-a11y/scope': ['error'],
  // jsx-a11y/aria-activedescendant-has-tabindex, jsx-a11y/no-noninteractive-tabindex
  'jsx-a11y/tabindex-no-positive': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for jsx-a11y configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsxA11yNurseryDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for jsx-a11y configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsxA11yPedanticDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for jsx-a11y configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsxA11yPerfDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for jsx-a11y configured - Off By Default with customizations
 */
export const jsxA11yRestrictionDummyRuleMap = {
  // jsx-a11y/anchor-has-content, jsx-a11y/anchor-is-valid
  'jsx-a11y/anchor-ambiguous-text': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for jsx-a11y configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsxA11yStyleDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for jsx-a11y configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsxA11ySuspiciousDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * Rule Map for jsx-a11y
 */
export const jsxA11yRuleMap = {
  ...jsxA11yCorrectnessDummyRuleMap,
  ...jsxA11yPedanticDummyRuleMap,
  ...jsxA11yPerfDummyRuleMap,
  ...jsxA11yRestrictionDummyRuleMap,
  ...jsxA11yStyleDummyRuleMap,
  ...jsxA11ySuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
