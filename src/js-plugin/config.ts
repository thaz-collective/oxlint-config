import type { ExternalPluginEntry, DummyRuleMap } from 'oxlint';

import { jsPluginTanStackQueryDummyRuleMap, jsPluginTanStackQueryPluginEntry } from './js-plugin-tanstack-query';
import { jsPluginTanStackRouterDummyRuleMap, jsPluginTanStackRouterPluginEntry } from './js-plugin-tanstack-router';
import { jsPluginVitePlusDummyRuleMap, jsPluginVitePlusPluginEntry } from './js-plugin-vite-plus';

export const jsPluginEntryList: ExternalPluginEntry[] = [
  jsPluginTanStackQueryPluginEntry,
  jsPluginTanStackRouterPluginEntry,
  jsPluginVitePlusPluginEntry,
];

export const jsPluginDummyRuleMap: DummyRuleMap = {
  ...jsPluginTanStackQueryDummyRuleMap,
  ...jsPluginTanStackRouterDummyRuleMap,
  ...jsPluginVitePlusDummyRuleMap,
};
