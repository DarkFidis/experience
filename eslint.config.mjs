import { defineConfig, globalIgnores } from "eslint/config";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import sortKeysFix from "eslint-plugin-sort-keys-fix";
import eslintJs from "@eslint/js";
import eslintTs from "typescript-eslint";
import eslintJest from "eslint-plugin-jest";
import eslintPrettierRecommended from 'eslint-plugin-prettier/recommended'
import globals from 'globals'

export default defineConfig([
    globalIgnores(["**/node_modules", "**/dist", "**/tmp", "**/*.js", "eslint.config.mjs"]),
    // Shared
  {
    languageOptions: {
      globals: { ...globals.node },
    },
  },
  eslintJs.configs.recommended,
  eslintTs.configs.recommendedTypeChecked,
  eslintTs.configs.eslintRecommended,
  eslintJest.configs['flat/recommended'],
  eslintPrettierRecommended,

  // TS
  {
    files: ['**/*.ts'],
    plugins: {
      'simple-import-sort': simpleImportSort,
      'sort-keys-fix': sortKeysFix,
    },

    languageOptions: {
      parser: eslintTs.parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
        project: ['./tsconfig.eslint.json'],
      },
    },

    rules: {
      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: ['signature', 'field', 'method'],
          classes: ['public-static-field', 'public-instance-method'],
        },
      ],
      "@typescript-eslint/await-thenable": "off",
      "@typescript-eslint/no-base-to-string": "warn",
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-implied-eval': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      "@typescript-eslint/only-throw-error": "off",
      "@typescript-eslint/prefer-promise-reject-errors": "off",
      '@typescript-eslint/restrict-template-expressions': 'off',
      '@typescript-eslint/unbound-method': 'off',
      '@typescript-eslint/ban-ts-comment': 'warn',

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          ignoreRestSiblings: true,
          argsIgnorePattern: '^_',
        },
      ],
    },
  },

  // JS
  {
    files: ['**/*.js'],
    extends: [eslintTs.configs.disableTypeChecked],
  },

  // Tests
  {
    files: ['**/*.test.ts'],
    languageOptions: {
      plugins: { jest: eslintJest },
      languageOptions: {
        globals: { ...eslintJest.environments.globals.globals },
      },
    },
    ...eslintJest.configs['flat/recommended'],
    rules: {
      ...eslintJest.configs['flat/recommended'].rules,

      'jest/consistent-test-it': [
        'error',
        {
          fn: 'it',
          withinDescribe: 'it',
        },
      ],

      'jest/no-alias-methods': 'error',
      'jest/no-conditional-expect': 'off',
      'jest/no-done-callback': 'warn',
      'jest/prefer-spy-on': 'error',
      'jest/prefer-to-be': 'error',
      'jest/prefer-to-contain': 'error',
      'jest/prefer-to-have-length': 'error',
      'jest/valid-expect-in-promise': 'warn',
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
]);