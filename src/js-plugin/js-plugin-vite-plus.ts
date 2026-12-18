import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

export const jsPluginVitePlusPluginEntry: ExternalPluginEntry = {
  name: 'js-plugin-vite-plus',
  specifier: 'vite-plus/oxlint-plugin',
};

export const jsPluginVitePlusDummyRuleMap: DummyRuleMap = {
  'js-plugin-vite-plus/prefer-vite-plus-imports': ['error'],
};
