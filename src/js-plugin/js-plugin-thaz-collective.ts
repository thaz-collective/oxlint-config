import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

export const jsPluginThazCollectivePluginEntry: ExternalPluginEntry = {
  name: 'js-plugin-thaz-collective',
  specifier: '@thaz/oxlint-config/thaz-collective',
} as const;

export const jsPluginThazCollectiveDummyRuleMap: DummyRuleMap = {
  'js-plugin-thaz-collective/max-classes-example': ['error'],
  // 'js-plugin-thaz-collective/options-factory-shape': ['off'],
  // 'js-plugin-thaz-collective/options-file-location': ['off'],
  // 'js-plugin-thaz-collective/query-options-require-key-factory': ['off'],
  // 'js-plugin-thaz-collective/require-query-options': ['off'],
} as const;
