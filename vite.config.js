import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { pages } from './src/catalog.js';

export default defineConfig(({ isSsrBuild }) => ({
  // 相对路径：部署在 github.io/<仓库名>/ 子路径下也能正常加载资源
  base: './',
  build: isSsrBuild
    ? {}
    : {
        modulePreload: false,
        rolldownOptions: {
          input: Object.fromEntries(pages.map(({ key, file }) => [key, resolve(import.meta.dirname, file)])),
        },
      },
  oxc: { jsx: { runtime: 'automatic' } },
}));
