import type { DummyRuleMap } from 'oxlint';

/**
 * All Correctness Rule Map for React Perf configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfCorrectnessDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Nursery Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfNurseryDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Pedantic Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfPedanticDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Perf Rule Map for React Perf configured - Error By Default with customizations
 */
export const reactPerfPerformanceDummyRuleMap: DummyRuleMap = {
  // react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-function-as-prop, react-perf/jsx-no-new-object-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-jsx-as-prop': ['off'],
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-function-as-prop, react-perf/jsx-no-new-object-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-new-array-as-prop': ['off'],
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-object-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-new-function-as-prop': ['off'],
  // react-perf/jsx-no-jsx-as-prop, react-perf/jsx-no-new-array-as-prop, react-perf/jsx-no-new-function-as-prop, react/jsx-no-constructed-context-values, react/no-object-type-as-default-prop
  'react-perf/jsx-no-new-object-as-prop': ['off'],
} as const;

/**
 * All Restriction Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfRestrictionDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Style Rule Map for React Perf configured - Off By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfStyleDummyRuleMap: DummyRuleMap = {} as const;

/**
 * All Suspicious Rule Map for React Perf configured - Error By Default with customizations
 *
 * Currently, there are no rules here
 */
export const reactPerfSuspiciousDummyRuleMap: DummyRuleMap = {} as const;

/**
 * Rule Map for React Perf
 */
export const reactPerfDummyRuleMap2: DummyRuleMap = {
  ...reactPerfCorrectnessDummyRuleMap,
  ...reactPerfPedanticDummyRuleMap,
  ...reactPerfPerformanceDummyRuleMap,
  ...reactPerfRestrictionDummyRuleMap,
  ...reactPerfStyleDummyRuleMap,
  ...reactPerfSuspiciousDummyRuleMap,
} as const;
