# lint-config

My shared linting and formatting configuration for JavaScript and TypeScript projects. It provides configurations for [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) and [Oxlint](https://oxc.rs/docs/guide/usage/linter).

## Installation

```sh
bun add --dev @alexandre-bordiere/lint-config oxlint oxfmt tsrs
```

## Usage

Create `oxfmt.config.ts` in the root of your project:

```ts
export { default } from '@alexandre-bordiere/lint-config/oxfmt'
```

Create `oxlint.config.ts` in the root of your project:

```ts
import config from '@alexandre-bordiere/lint-config/oxlint'
import { defineConfig } from 'oxlint'

export default defineConfig({ extends: [config] })
```

For React projects, use the React Oxlint configuration instead:

```ts
import config from '@alexandre-bordiere/lint-config/oxlint/react'
import { defineConfig } from 'oxlint'

export default defineConfig({ extends: [config] })
```
