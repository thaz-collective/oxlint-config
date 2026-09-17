import { defineConfig } from 'oxlint';

export const routerPathParamFileConfigRules = defineConfig({
  rules: {
    // In router files we don't always have the standard filename casing when dealing with path parameters
    'unicorn/filename-case': 'off',
  },
});

export const routerPathParamFileConfig = defineConfig({
  overrides: [
    {
      files: ['**/src/routes/**/$*.tsx'],

      rules: routerPathParamFileConfigRules.rules,
    },
  ],
});
