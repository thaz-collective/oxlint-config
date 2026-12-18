import { eslintCompatPlugin } from '@oxlint/plugins';

import { optionsFactoryShape } from './options-factory-shape';
import { optionsFileLocation } from './options-file-location';
import { queryOptionsRequireKeyFactory } from './query-options-require-key-factory';
import { requireQueryOptions } from './require-query-options';

export const thazCollectivePlugin = eslintCompatPlugin({
  meta: {
    name: 'thaz-collective',
  },
  rules: {
    'options-factory-shape': optionsFactoryShape,
    'options-file-location': optionsFileLocation,
    'query-options-require-key-factory': queryOptionsRequireKeyFactory,
    'require-query-options': requireQueryOptions,
  },
});

export default thazCollectivePlugin;
