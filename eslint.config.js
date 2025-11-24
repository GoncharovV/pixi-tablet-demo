import globals from 'globals';
import { eslintConfig, eslintConfigReact } from '@goncharovv/eslint-config';


/** @type {import('eslint').Linter.Config[]} */
export default [
  ...eslintConfig,
  ...eslintConfigReact,

  { languageOptions: { globals: { ...globals.browser } } },

  {
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
      'react/no-unknown-property': 'off',
    },
  },
];
