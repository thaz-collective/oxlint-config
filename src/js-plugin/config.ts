import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

import { jsPluginTanStackQueryDummyRuleMap, jsPluginTanStackQueryPluginEntry } from './js-plugin-tanstack-query';
import { jsPluginTanStackRouterDummyRuleMap, jsPluginTanStackRouterPluginEntry } from './js-plugin-tanstack-router';

export const jsPluginEntryList: ExternalPluginEntry[] = [
  jsPluginTanStackQueryPluginEntry,
  jsPluginTanStackRouterPluginEntry,
];

export const jsPluginDummyRuleMap: DummyRuleMap = {
  ...jsPluginTanStackQueryDummyRuleMap,
  ...jsPluginTanStackRouterDummyRuleMap,
};
