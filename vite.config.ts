import { defineConfig } from 'vite-plus';
import { externalizeDeps } from 'vite-plugin-externalize-deps';

import { oxfmtConfig } from '@thaz/oxfmt-config';

export default defineConfig({
  staged: {
    '*.{js,ts,tsx}': 'vp check --fix',
  },
  run: {
    cache: {
      scripts: false,
      tasks: true,
    },
    tasks: {
      build: {
        command: 'vp pack',
      },
      check: {
        command: 'vp check',
      },
      fmt: {
        command: 'vp fmt',
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [externalizeDeps()],
  pack: {
    dts: {
      build: true,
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
  fmt: oxfmtConfig,
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
