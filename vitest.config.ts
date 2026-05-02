import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // This provides a browser-like environment (document, window, etc.)
    environment: 'jsdom', 
    globals: true, // Allows using 'describe', 'it', 'expect' without importing them
  },
});