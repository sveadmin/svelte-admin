import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import svelte from 'eslint-plugin-svelte'

/**
 * ESLint flat config for @sveadmin/element.
 * Logic rules only: no stylistic rules are enabled — formatting stays
 * hand-controlled by project convention (e.g. one import specifier per
 * line). Deliberately no Prettier in this repo.
 *
 * Tweak rules to taste; 'warn' rules are candidates to
 * tighten once the existing code is cleaned up.
 */
export default tseslint.config(
  {
    ignores: ['dist/**', 'build/**', '.svelte-kit/**', 'coverage/**', 'node_modules/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...svelte.configs['flat/recommended'],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    // TypeScript inside .svelte files and .svelte.ts rune files
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-console': 'warn',
    },
  },
)
