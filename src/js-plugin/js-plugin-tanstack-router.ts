import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

export const jsPluginTanStackRouterPluginEntry: ExternalPluginEntry = {
  name: 'js-plugin-tanstack-router',
  specifier: '@tanstack/eslint-plugin-router',
};

export const jsPluginTanStackRouterDummyRuleMap: DummyRuleMap = {
  'js-plugin-tanstack-router/create-route-property-order': ['error'],
};
