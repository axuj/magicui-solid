# Magic UI Solid

<p align="center">
  <img src="public/favicon.svg" width="96" height="96" alt="Magic UI Solid" />
</p>

<p align="center">
  UI Library for Design Engineers — a <a href="https://solidjs.com">SolidJS</a> port of <a href="https://magicui.design">Magic UI</a>, distributed as a <a href="https://ui.shadcn.com/docs/registry">shadcn registry</a>.
</p>

<div align="center">
  <a href="https://github.com/axuj/magicui-solid/stargazers"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/axuj/magicui-solid"></a>
  <a href="https://github.com/axuj/magicui-solid/forks"><img alt="GitHub Forks" src="https://img.shields.io/github/forks/axuj/magicui-solid"></a>
  <a href="https://github.com/axuj/magicui-solid/blob/master/LICENSE.md"><img alt="License" src="https://img.shields.io/badge/License-MIT-yellow.svg"></a>
</div>

## Features

- **SolidJS-native** — built with [SolidJS](https://solidjs.com) and [UI SDK](https://ui-sdk.dev) (the primitives behind [solid-ui](https://www.solid-ui.com)) instead of React
- **78 components** — ported from [magicui.design](https://magicui.design), including animations, text effects, buttons, and backgrounds
- **Copy-paste friendly** — install any component in seconds with the shadcn CLI
- **Tailwind CSS v4** — components ship with their own animations and keyframes

## Solid 2

This branch is the Solid 2 build, targeting `solid-js` 2.0.5 with the official v2 reactivity model and lint preset. The `button` item some components depend on, and the `cn` helper every install writes, come straight from [solid-ui's nova registry](https://www.solid-ui.com/r/styles/nova/button.json) built on [UI SDK](https://ui-sdk.dev), so your project needs the `~` path alias that solid-ui uses by default; the components themselves stay self-hosted. See the [migration notes](https://github.com/axuj/magicui-solid/blob/master/docs/solid-2-migration.md) for the full set of changes.

`@ui-sdk/solid` declares `solid-js@^2.0.0`, so the stable `2.0.x` releases install without `legacy-peer-deps`.

## Solid 1

The previous build, on Solid 1 with Kobalte, is frozen on the [`v1` branch](https://github.com/axuj/magicui-solid/tree/v1) and served at [axuj.github.io/magicui-solid/v1](https://axuj.github.io/magicui-solid/v1). Its registry still installs through `https://axuj.github.io/magicui-solid/v1/r/{name}.json`; it stops receiving updates.

## Installation

First add the `@magicui-solid` registry to your `components.json` (see the [Installation guide](https://axuj.github.io/magicui-solid/docs/installation) for prerequisites, registry setup and theme injection). Then install any component:

```sh
npx shadcn@latest add @magicui-solid/marquee
```

Each component installs its dependencies and injects the theme into your `app.css` automatically.

## Documentation

Visit [https://axuj.github.io/magicui-solid](https://axuj.github.io/magicui-solid) to browse the components and view usage examples for each one.

## Local Development

```sh
nub install        # install dependencies (nub is the package manager, not pnpm)
nub run dev        # start dev server at localhost:4321
nub run build      # build registry + production site to ./dist/
nub run registry   # rebuild registry.json + public/r/*.json and validate the registry
nub run smoke      # smoke-test all component pages in the browser
```

Before submitting changes, run:

```sh
nub run lint:fix && nub run ts-check
```

## Tech Stack

- [Astro](https://astro.build) + [Starlight](https://starlight.astro.build) — docs site
- [SolidJS](https://solidjs.com) + [UI SDK](https://ui-sdk.dev) — components
- [solid-ui](https://www.solid-ui.com) — base UI files and the distributed button, from its nova registry
- [Tailwind CSS v4](https://tailwindcss.com) — styling
- [shadcn registry](https://ui.shadcn.com/docs/registry) — distribution

## Project Structure

```text
/
├── src/
│   ├── components/        # Site-only UI helpers
│   ├── content/docs/      # Starlight docs (one page per component)
│   ├── demos/             # Live demos rendered on component pages
│   ├── registry/magicui/  # The actual registry components (source of truth)
│   └── styles/            # Global CSS
├── registry.ts            # Single source of truth for the registry
├── scripts/               # Registry build, check and smoke test scripts
└── public/r/              # Generated registry JSON consumed by the shadcn CLI
```

## Related

- [magicui](https://github.com/magicuidesign/magicui) — the original React library
- [magicui.design](https://magicui.design) — official Magic UI docs

## License

magicui-solid is a SolidJS port of [Magic UI](https://github.com/magicuidesign/magicui). The upstream MIT license and its copyright notice are preserved verbatim in [LICENSE.md](https://github.com/axuj/magicui-solid/blob/master/LICENSE.md); this port is distributed under the same terms.
