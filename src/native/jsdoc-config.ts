import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for JSDoc configured - Error By Default with customizations
 */
export const jsdocCorrectnessDummyRuleMap = {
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
} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for JSDoc configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsdocNurseryDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for JSDoc configured - Off By Default with customizations
 */
export const jsdocPedanticDummyRuleMap = {
  // jsdoc/require-param-description, jsdoc/require-param-name, jsdoc/require-param-type
  'jsdoc/require-param': ['off'],
  // jsdoc/require-param, jsdoc/require-param-name, jsdoc/require-param-type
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
} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for JSDoc configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsdocPerfDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for JSDoc configured - Off By Default with customizations
 */
export const jsdocRestrictionDummyRuleMap = {
  'jsdoc/check-access': ['error'],
  // jsdoc/no-blank-blocks
  'jsdoc/empty-tags': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for JSDoc configured - Off By Default with customizations
 */
export const jsdocStyleDummyRuleMap = {
  // jsdoc/empty-tags
  'jsdoc/no-blank-blocks': ['error'],
  // jsdoc/require-throws-type
  'jsdoc/require-throws-description': ['error'],
  // jsdoc/require-yields, jsdoc/require-yields-type
  'jsdoc/require-yields-description': ['error'],
} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for JSDoc configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const jsdocSuspiciousDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * Rule Map for JSDoc
 */
export const jsdocRuleMap = {
  ...jsdocCorrectnessDummyRuleMap,
  ...jsdocPedanticDummyRuleMap,
  ...jsdocPerfDummyRuleMap,
  ...jsdocRestrictionDummyRuleMap,
  ...jsdocStyleDummyRuleMap,
  ...jsdocSuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
