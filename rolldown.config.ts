import { defineConfig } from 'rolldown';

// https://rolldown.rs/reference/
export default defineConfig({
  checks: {
    circularDependency: true,
  },
  output: {
    externalLiveBindings: false,
  },
  plugins: [
    // https://www.npmjs.com/package/unplugin-vue
  ],
});
