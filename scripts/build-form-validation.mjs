import { build } from 'vite';

await build({
  configFile: false,
  publicDir: false,
  build: {
    outDir: 'public',
    emptyOutDir: false,
    lib: {
      entry: 'src/scripts/form-validation.js',
      name: 'FormValidation',
      formats: ['iife'],
      fileName: () => 'form-validation.js',
    },
    minify: false,
  },
});
