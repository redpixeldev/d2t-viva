import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  compressHTML: false,

  fonts: [
      {
          provider: fontProviders.local(),
          name: 'minion-pro',
          cssVariable: '--font-minion-pro',
          // WOFF1 files lack the OS/2 metrics capsize needs for optimized fallbacks
          optimizedFallbacks: false,
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/MinionPro-Regular.woff'],
                      weight: 400,
                      style: 'normal',
                  },
              ],
          },
      },
      {
          provider: fontProviders.local(),
          name: 'soligant',
          cssVariable: '--font-soligant',
          optimizedFallbacks: false,
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/Soligant.woff'],
                      weight: 400,
                      style: 'normal',
                  },
              ],
          },
      },
  ],

  build: {
      assets: 'assets',
      format: 'file',
	},

  vite: {
      plugins: [tailwindcss()],
      build: {
          assetsInlineLimit: 0,
          rollupOptions: {
              output: {
                  entryFileNames: 'assets/main.js',
                  assetFileNames: 'assets/main[extname]',
              },
          },
      },
	},

  output: 'static',
});
