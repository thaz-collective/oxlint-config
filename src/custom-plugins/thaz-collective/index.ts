import { eslintCompatPlugin } from '@oxlint/plugins';

import { maxClassesExample } from './rules/max-classes-example';
import { optionsFactoryShape } from './rules/options-factory-shape';
import { optionsFileLocation } from './rules/options-file-location';
import { queryOptionsRequireKeyFactory } from './rules/query-options-require-key-factory';
import { requireQueryOptions } from './rules/require-query-options';

export const thazCollectivePlugin = eslintCompatPlugin({
  meta: {
    name: 'thaz-collective',
  },
  rules: {
    'max-classes-example': maxClassesExample,
    'options-factory-shape': optionsFactoryShape,
    'options-file-location': optionsFileLocation,
    'query-options-require-key-factory': queryOptionsRequireKeyFactory,
    'require-query-options': requireQueryOptions,
  },
});

export default thazCollectivePlugin;
