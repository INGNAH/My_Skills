import { realpathSync } from 'node:fs';
import { defineConfig } from 'astro/config';

const canonicalRoot = (() => {
  try {
    return realpathSync.native(process.cwd());
  } catch {
    return process.cwd();
  }
})();

export default defineConfig({
  root: canonicalRoot,
  site: 'https://ingnah.github.io',
  base: '/My_Skills',
});
