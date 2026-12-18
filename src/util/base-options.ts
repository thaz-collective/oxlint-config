import type { OxlintEnv, RuleCategories, OxlintConfig } from 'oxlint';

export const categoryConfig: RuleCategories = {
  // https://oxc.rs/docs/guide/usage/linter/config.html#enable-groups-of-rules-with-categories
  // https://oxc.rs/docs/guide/usage/linter/config-file-reference.html#categories
  correctness: 'off',
  nursery: 'off',
  pedantic: 'off',
  perf: 'off',
  restriction: 'off',
  style: 'off',
  suspicious: 'off',
} as const;

export const envConfig: OxlintEnv = {
  // https://oxc.rs/docs/guide/usage/linter/config-file-reference.html#env
  browser: true,
  builtin: true,
  // TODO: look and see if I can safely bump to 2024 or if I need any polyfills for 2023/2024
  es2023: true,
  node: true,
} as const;

export type OxlintOptions = NonNullable<OxlintConfig['options']>;

export const optionsConfig: OxlintOptions = {
  reportUnusedDisableDirectives: 'error',
  typeAware: true,
  typeCheck: true,
} as const;
