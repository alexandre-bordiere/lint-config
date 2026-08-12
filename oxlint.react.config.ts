import { defineConfig } from 'oxlint'

import base from './oxlint.config.ts'

export default defineConfig({
  env: { browser: true },
  extends: [base],
  plugins: ['jsx-a11y', 'react', 'react-perf'],
  rules: {
    'react/button-has-type': 'error',
    'react/checked-requires-onchange-or-readonly': 'error',
    'react/function-component-definition': [
      'error',
      { namedComponents: 'function-declaration', unnamedComponents: 'function-expression' },
    ],
    'react/invariant': 'error',
    'react/jsx-boolean-value': ['error', 'never'],
    'react/jsx-no-target-blank': 'error',
    'react/jsx-no-useless-fragment': 'error',
    'react/no-clone-element': 'error',
    'react/no-danger': 'error',
    'react/no-react-children': 'error',
    'react/no-unescaped-entities': 'error',
    'react/no-unknown-property': 'error',
    'react/only-export-components': [
      'error',
      { allowCompoundComponents: true, allowConstantExport: true },
    ],
    'react/prefer-function-component': 'error',
    'react/react-in-jsx-scope': 'off',
    'react/rules-of-hooks': 'error',
    'react/syntax': 'error',
    'react/todo': 'error',
    'react/unsupported-syntax': 'error',
  },
})
