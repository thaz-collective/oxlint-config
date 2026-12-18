import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

export const jsPluginThazCollectivePluginEntry: ExternalPluginEntry = {
  name: 'js-plugin-thaz-collective',
  specifier: '@thaz/oxlint-config/thaz-collective',
};

export const jsPluginThazCollectiveDummyRuleMap: DummyRuleMap = {
  'options-factory-shape': ['error'],
  'options-file-location': ['error'],
  'query-options-require-key-factory': ['error'],
  'require-query-options': ['error'],
};
