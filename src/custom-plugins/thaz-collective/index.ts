import { eslintCompatPlugin } from '@oxlint/plugins';

import { maxClassesExample } from './rules/max-classes-example';

export const thazCollectivePlugin = eslintCompatPlugin({
  meta: {
    name: 'thaz-collective',
  },
  rules: {
    'max-classes-example': maxClassesExample,
    // 'options-factory-shape': optionsFactoryShape,
    // 'options-file-location': optionsFileLocation,
    // 'query-options-require-key-factory': queryOptionsRequireKeyFactory,
    // 'require-query-options': requireQueryOptions,
  },
});

export default thazCollectivePlugin;
