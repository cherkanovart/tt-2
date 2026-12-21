import react from '@eslint-react/eslint-plugin';
import js from '@eslint/js';
import next from '@next/eslint-plugin-next';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const hooks = reactHooks.configs.flat.recommended;
const reactTypescript = react.configs['strict-typescript'];

// Let the official Hooks plugin report overlapping rules once.
const reactRules = Object.entries(reactTypescript.rules).filter(
  ([name]) => !(name.replace('@eslint-react/', 'react-hooks/') in hooks.rules),
);

export default defineConfig([
  globalIgnores(['.next/', '.vercel/', 'next-env.d.ts']),
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.strictTypeChecked,
      next.configs['core-web-vitals'],
      { ...reactTypescript, rules: Object.fromEntries(reactRules) },
      hooks,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'react-hooks/exhaustive-deps': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { args: 'all', argsIgnorePattern: '^_$' },
      ],
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
      '@typescript-eslint/no-confusing-void-expression': [
        'error',
        { ignoreArrowShorthand: true },
      ],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'JSXExpressionContainer > :matches(ConditionalExpression, LogicalExpression[operator!="&&"], LogicalExpression[left.type=/^(LogicalExpression|BinaryExpression)$/])',
          message:
            'Compute labels and compound conditions before returning JSX.',
        },
      ],
    },
  },
  {
    files: ['src/{components,lib}/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['@/app/*', '@/features/*'] },
      ],
    },
  },
  prettier,
]);
