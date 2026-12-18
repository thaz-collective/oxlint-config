import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

export const jsPluginVitePlusPluginEntry: ExternalPluginEntry = {
  name: 'vite-plus',
  specifier: 'vite-plus/oxlint-plugin',
};

export const jsPluginVitePlusDummyRuleMap: DummyRuleMap = {
  'vite-plus/prefer-vite-plus-imports': ['error'],
};
