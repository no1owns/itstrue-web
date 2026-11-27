// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import globals from 'globals';

export default [
  { ignores: ['dist/', '.astro/', 'node_modules/', 'tools/hero-smoke/clouds.mjs'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs['flat/recommended'],
  // Accessibility rules for Astro markup (via eslint-plugin-jsx-a11y-x).
  ...astro.configs['flat/jsx-a11y-recommended'],
  { files: ['tools/**/*.cjs'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
];
