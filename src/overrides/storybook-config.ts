import { defineConfig } from 'oxlint';

export const storyBookConfigRules = defineConfig({
  rules: {
    // In storybook code we may need default exports
    'import/no-default-export': 'off',
  },
});

export const storyBookConfig = defineConfig({
  overrides: [
    {
      files: ['**/src/**/*.stories.{ts,tsx}', '**/.storybook/**'],

      rules: storyBookConfigRules.rules,
    },
  ],
});
