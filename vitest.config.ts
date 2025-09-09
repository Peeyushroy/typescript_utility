import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Test patterns - only run implemented tests
    include: ['tests/**/*.implemented.test.ts'],
    exclude: ['tests/**/*.test.ts', 'node_modules', 'dist'],
    
    // Environment
    environment: 'node',
    
    // Test timeouts
    testTimeout: 10000,
    hookTimeout: 10000,
  },
  
  // TypeScript path resolution
  resolve: {
    alias: {
      '@': './src'
    }
  }
});
