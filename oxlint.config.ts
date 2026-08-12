import { defineConfig } from 'oxlint'

export default defineConfig({
  categories: {
    correctness: 'error',
    nursery: 'error',
    perf: 'error',
    style: 'error',
    suspicious: 'error',
  },
  options: { typeAware: true },
  plugins: ['eslint', 'import', 'oxc', 'typescript', 'unicorn'],
  rules: {
    'func-names': ['error', 'always', { generators: 'never' }],
    'func-style': ['error', 'declaration'],
    'import/no-named-export': 'off',
    'import/prefer-default-export': 'off',
    'new-cap': 'off',
    'no-magic-numbers': 'off',
    'sort-imports': 'off',
    'unicorn/filename-case': 'off',
  },
})
