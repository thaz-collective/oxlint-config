import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for React Perf configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfCorrectnessDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Nursery Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfNurseryDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Pedantic Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfPedanticDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Perf Rule Map for React Perf configured - Error By Default with customizations
 */
export const reactPerfPerfDummyRuleMap = {
  // react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-function-as-prop, react-perf/jsx-no-new-object-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-jsx-as-prop': ['off'],
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-function-as-prop, react-perf/jsx-no-new-object-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-new-array-as-prop': ['off'],
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-object-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-new-function-as-prop': ['off'],
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-function-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-new-object-as-prop': ['off'],
} as const satisfies DummyRuleMap;

/**
 * All Restriction Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfRestrictionDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Style Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfStyleDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * All Suspicious Rule Map for React Perf configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfSuspiciousDummyRuleMap = {} as const satisfies DummyRuleMap;

/**
 * Rule Map for React Perf
 */
export const reactPerfRuleMap = {
  ...reactPerfCorrectnessDummyRuleMap,
  ...reactPerfPedanticDummyRuleMap,
  ...reactPerfPerfDummyRuleMap,
  ...reactPerfRestrictionDummyRuleMap,
  ...reactPerfStyleDummyRuleMap,
  ...reactPerfSuspiciousDummyRuleMap,
} as const satisfies DummyRuleMap;
