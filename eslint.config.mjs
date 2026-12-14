import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      // ESLint 7 と同じく catch 句の未使用変数は許す（ESLint 9 から既定が変わった）
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
      // ESLint 10 で recommended に入った新ルール。既存コードの書き換えは別対応にする
      'preserve-caught-error': 'off',
    },
  },
  {
    files: ['src/**/*.worker.js'],
    languageOptions: {
      globals: globals.worker,
    },
  },
];
