import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for JSDoc configured - Error By Default with customizations
 */
export const jsdocCorrectnessDummyRuleMap: DummyRuleMap = {
  // jsdoc/require-property, jsdoc/require-property-description, jsdoc/require-property-name, jsdoc/require-property-type
  'jsdoc/check-property-names': ['error'],
  'jsdoc/check-tag-names': ['error'],
  'jsdoc/implements-on-classes': ['error'],
  'jsdoc/no-defaults': ['error'],
  // jsdoc/check-property-names, jsdoc/require-property-description, jsdoc/require-property-name, jsdoc/require-property-type
  'jsdoc/require-property': ['error'],
  // jsdoc/check-property-names, jsdoc/require-property, jsdoc/require-property-name, jsdoc/require-property-type
  'jsdoc/require-property-description': ['error'],
  // jsdoc/check-property-names, jsdoc/require-property, jsdoc/require-property-description, jsdoc/require-property-type
  'jsdoc/require-property-name': ['error'],
  // jsdoc/check-property-names, jsdoc/require-property, jsdoc/require-property-description, jsdoc/require-property-name
  'jsdoc/require-property-type': ['error'],
  // jsdoc/require-yields-description, jsdoc/require-yields-type
  'jsdoc/require-yields': ['error'],
} as const;

/**
 * All Nursery Rule Map for JSDoc configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsdocNurseryDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Pedantic Rule Map for JSDoc configured - Off By Default with customizations
 */
export const jsdocPedanticDummyRuleMap: DummyRuleMap = {
  // jsdoc/require-param-description, jsdoc/require-param-name, jsdoc/require-param-type
  'jsdoc/require-param': ['off'],
  // jsdoc/require-hyphen-before-param-description, jsdoc/require-param, jsdoc/require-param-name, jsdoc/require-param-type
  'jsdoc/require-param-description': ['error'],
  // jsdoc/require-param, jsdoc/require-param-description, jsdoc/require-param-type
  'jsdoc/require-param-name': ['off'],
  // jsdoc/require-param, jsdoc/require-param-description, jsdoc/require-param-name
  'jsdoc/require-param-type': ['off'],
  // jsdoc/require-returns-description, jsdoc/require-returns-type
  'jsdoc/require-returns': ['off'],
  // jsdoc/require-returns, jsdoc/require-returns-type
  'jsdoc/require-returns-description': ['error'],
  // jsdoc/require-returns, jsdoc/require-returns-description
  'jsdoc/require-returns-type': ['off'],
  // jsdoc/require-throws-description
  'jsdoc/require-throws-type': ['off'],
  // jsdoc/require-yields, jsdoc/require-yields-description
  'jsdoc/require-yields-type': ['off'],
} as const;

/**
 * All Perf Rule Map for JSDoc configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsdocPerformanceDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Restriction Rule Map for JSDoc configured - Off By Default with customizations
 */
export const jsdocRestrictionDummyRuleMap: DummyRuleMap = {
  'jsdoc/check-access': ['error'],
  // jsdoc/no-blank-blocks
  'jsdoc/empty-tags': ['error'],
} as const;

/**
 * All Style Rule Map for JSDoc configured - Off By Default with customizations
 */
export const jsdocStyleDummyRuleMap: DummyRuleMap = {
  // jsdoc/require-asterisk-prefix
  'jsdoc/no-bad-blocks': ['error'],
  // jsdoc/empty-tags
  'jsdoc/no-blank-blocks': ['error'],
  // jsdoc/no-bad-blocks
  'jsdoc/require-asterisk-prefix': ['error'],
  // jsdoc/require-param-description
  'jsdoc/require-hyphen-before-param-description': ['error'],
  'jsdoc/require-template-description': ['error'],
  // jsdoc/require-throws-type
  'jsdoc/require-throws-description': ['error'],
  // jsdoc/require-yields, jsdoc/require-yields-type
  'jsdoc/require-yields-description': ['error'],
} as const;

/**
 * All Suspicious Rule Map for JSDoc configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsdocSuspiciousDummyRuleMap: DummyRuleMap = {} as const;

/**
 * Rule Map for JSDoc
 */
export const jsdocDummyRuleMap: DummyRuleMap = {
  ...jsdocCorrectnessDummyRuleMap,
  ...jsdocPedanticDummyRuleMap,
  ...jsdocPerformanceDummyRuleMap,
  ...jsdocRestrictionDummyRuleMap,
  ...jsdocStyleDummyRuleMap,
  ...jsdocSuspiciousDummyRuleMap,
} as const;
