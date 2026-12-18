import type { DummyRuleMap, OxlintOverride } from 'oxlint';

export const storyBookDummyRuleMap: DummyRuleMap = {
  // In storybook code we may need default exports
  'import/no-default-export': ['off'],
} as const;

export const storyBookOverride: OxlintOverride = {
  files: ['**/src/**/*.stories.{ts,tsx}', '**/.storybook/**'],

  rules: storyBookDummyRuleMap,
} as const;
