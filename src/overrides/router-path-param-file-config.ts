import type { DummyRuleMap, OxlintOverride } from 'oxlint';

export const routerPathParamFileDummyRuleMap: DummyRuleMap = {
  // In router files we don't always have the standard filename casing when dealing with path parameters
  'unicorn/filename-case': ['off'],
} as const;

export const routerPathParamFileOverride: OxlintOverride = {
  files: ['**/src/routes/**/$*.tsx'],

  rules: routerPathParamFileDummyRuleMap,
} as const;
