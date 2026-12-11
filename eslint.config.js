const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');
module.exports = defineConfig([
  expo,
  {
    ignores: [
      '.work/**',
      'dist/**',
      'coverage/**',
      'supabase/functions/**',
      '.expo/**',
      'src/types/database.ts',
    ],
  },
]);
