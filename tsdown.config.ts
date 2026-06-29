import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: 'lib/index.ts',
  outDir: 'dist',
  platform: 'browser',
  exports: true,
  clean: true,
  dts: { vue: true },
  css: {
    transformer: 'lightningcss',
    lightningcss: {
      cssModules: {
        pure: true,
      },
    },
  },
  plugins: [vue()],
});
