import { defineConfig } from 'vite-plus';

import { oxfmtConfig } from '@thaz/oxfmt-config';

// https://viteplus.dev/config/
export default defineConfig({
  // https://viteplus.dev/guide/commit-hooks
  // https://viteplus.dev/config/staged
  staged: {
    '*': 'vpr check:fix --no-error-on-unmatched-pattern',
  },

  // https://viteplus.dev/config/run
  // https://viteplus.dev/guide/run
  run: {
    cache: true,
  },

  resolve: {
    tsconfigPaths: true,
  },

  // https://viteplus.dev/config/pack
  // https://viteplus.dev/guide/pack
  pack: {
    dts: {
      tsc: {
        build: true,
      },
    },
    outputOptions: {
      preserveModules: true,
    },
    entry: {
      index: './src/index.ts',
      'thaz-collective': './src/custom-plugins/thaz-collective/index.ts',
    },
    exports: {
      customExports: {
        '.': {
          types: './dist/index.d.mts',
          import: './dist/index.mjs',
        },
        './thaz-collective': {
          types: './dist/thaz-collective.d.mts',
          import: './dist/thaz-collective.mjs',
        },
      },
    },
  },

  // https://viteplus.dev/guide/check
  // https://viteplus.dev/config/fmt
  // https://viteplus.dev/guide/fmt
  fmt: oxfmtConfig,

  // https://viteplus.dev/guide/check
  // https://viteplus.dev/config/lint
  // https://viteplus.dev/guide/lint
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
