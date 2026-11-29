import { defineConfig } from 'vitest/config';
import tsxPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsxPaths()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    pool: 'threads',
    exclude: ['e2e/**', 'node_modules/**', '.next/**'],
    include: ['src/**/*.test.{ts,tsx}'],
    reporters: ['verbose'],
  },
});
