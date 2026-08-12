import { defineConfig } from 'oxfmt'

export default defineConfig({
  arrowParens: 'avoid',
  jsdoc: true,
  objectWrap: 'collapse',
  quoteProps: 'consistent',
  semi: false,
  singleAttributePerLine: true,
  singleQuote: true,
  sortImports: true,
  sortPackageJson: { sortScripts: true },
  sortTailwindcss: true,
  vueIndentScriptAndStyle: true,
})
