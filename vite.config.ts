import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import monkey from 'vite-plugin-monkey';
import pkg from './package.json';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    svelte(),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: pkg.name,
        version: pkg.version,
        description: pkg.description,
        author: pkg.author,
        icon: 'https://www.google.com/s2/favicons?sz=64&domain=finviz.com',
        namespace: 'com.cartercarling.finviz-tampermonkey',
        match: ['https://elite.finviz.com/screener.ashx*'],
        source: 'https://github.com/carter121/finviz-tampermonkey',
        updateURL: 'https://carter121.github.io/finviz-tampermonkey/finviz-tampermonkey.user.js',
        downloadURL: 'https://carter121.github.io/finviz-tampermonkey/finviz-tampermonkey.user.js',
      },
    }),
  ],
});
