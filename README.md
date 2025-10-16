# TypeScript Katas Starter (pnpm + Vitest)

This is a basic starter repository for doing katas in TypeScript, using [Vitest](https://vitest.dev/) as the test runner and [pnpm](https://pnpm.io) as the package manager.

- Write your kata solutions in the `app` directory.
- Write test files in the `tests` directory.

## Suggested Katas

[Made Tech Katas](https://learn.madetech.com/katas/)

## Getting started

Install dependencies (requires Node and pnpm):

```sh
pnpm install
```

## Running tests

Run the full test suite with coverage:

```sh
pnpm test
```

Watch mode (reruns on file changes):

```sh
pnpm run test:watch
```

Run a single test by name (pattern):

```sh
pnpm vitest -t subtract
```

Alternatively, run a specific file:

```sh
pnpm vitest tests/subtract.spec.ts
```

Coverage reports are generated using V8 (text output and HTML in `coverage/`).

## Notes

- Path alias `@/*` → `app/*` is configured in `vite.config.ts`, so imports like `import { sum } from '@/sum'` work in tests and source files.
- If you see "The CJS build of Vite's Node API is deprecated" when running tests: this project is configured as ESM by default to avoid it. Specifically: package.json sets `"type": "module"`, and tsconfig uses `"module": "ESNext"` and `"moduleResolution": "Bundler"`. See https://vite.dev/guide/troubleshooting.html#vite-cjs-node-api-deprecated
- Type checking without emitting JavaScript:

```sh
pnpm run typecheck
```


## pnpm via Corepack

If you don't have pnpm installed locally, you can use Corepack (bundled with recent Node versions):

```sh
corepack enable
```

Then install and run tests as usual:

```sh
pnpm install
pnpm test
```
