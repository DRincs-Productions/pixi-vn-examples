# Pixi'VN examples

Use the Bun version pinned in `package.json`.

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run build` to generate the static site in `dist/`.

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Biome rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Biome configuration

If you are developing a production application, you can adjust the lint and formatter rules in `biome.json`. See the [Biome configuration documentation](https://biomejs.dev/reference/configuration/) for the full list of rules and categories.
