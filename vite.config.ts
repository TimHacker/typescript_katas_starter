import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'app'),
    },
  },
  test: {
    globals: true,
    include: ['tests/**/*.{test,spec}.{ts,tsx,js,jsx}'],
    coverage: {
      reporter: ['text', 'html'],
      provider: 'v8',
    },
  },
});
