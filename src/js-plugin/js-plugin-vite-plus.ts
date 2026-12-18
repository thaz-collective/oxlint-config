import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

export const jsPluginVitePlusPluginEntry: ExternalPluginEntry = {
  name: 'js-plugin-vite-plus',
  specifier: 'vite-plus/oxlint-plugin',
} as const;

export const jsPluginVitePlusDummyRuleMap: DummyRuleMap = {
  'js-plugin-vite-plus/prefer-vite-plus-imports': ['error'],
} as const;
