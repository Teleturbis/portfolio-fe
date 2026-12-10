import js from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  // Base recommended configs
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Custom rules
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      '@eslint-react': eslintReact,
      'react-hooks': reactHooksPlugin,
    },
    rules: {
      // Ihre gewünschten harten Regeln
      'no-console': 'error',
      'no-unused-vars': 'off', // Aus für JS, da TS-Regel verwendet wird
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Code Quality Regeln
      'no-debugger': 'error',
      'no-alert': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'no-duplicate-imports': 'error',
      'no-return-await': 'error',

      // TypeScript spezifische Regeln (ohne Type-checking)
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/prefer-as-const': 'error',
      '@typescript-eslint/no-array-constructor': 'error',

      // React/Next.js spezifische Regeln
      'react-hooks/exhaustive-deps': 'error',
      '@eslint-react/dom-no-unsafe-target-blank': 'error',
    },
  },

  // Config files override
  {
    files: ['*.config.js', '*.config.mjs', 'tailwind.config.js'],
    rules: {
      'no-console': 'off',
    },
  },

  // Test files override
  {
    files: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
    rules: {
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // Ignore patterns
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'out/**',
      'dist/**',
      '.pnpm-store/**',
      'public/**',
      '*.config.js',
      '*.config.mjs',
    ],
  }
);
