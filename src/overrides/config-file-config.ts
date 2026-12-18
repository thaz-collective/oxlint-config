import type { DummyRuleMap, OxlintOverride } from 'oxlint';

export const configFileDummyRuleMap: DummyRuleMap = {
  // In config files we need default exports
  'import/no-default-export': ['off'],
} as const;

export const configFileOverride: OxlintOverride = {
  files: ['**/*.config.ts'],

  rules: configFileDummyRuleMap,
} as const;
