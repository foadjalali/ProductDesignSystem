# Product Design System

A Next.js design system with reusable UI components, page patterns, Light/Dark themes, and English/Persian layouts.

## Requirements

- Node.js 18.18 or newer
- Yarn 1.x

## Run locally

Install dependencies:

```bash
yarn install
```

Start the development server:

```bash
yarn dev
```

Then open:

- [http://localhost:3000](http://localhost:3000) — landing page
- [http://localhost:3000/ui-kit](http://localhost:3000/ui-kit) — UI Kit documentation

## Production build

```bash
yarn build
yarn start
```

## Other commands

```bash
yarn format        # Format source files
yarn format:check  # Check formatting
```

## Example pages

- `/ui-kit/examples/dashboard` — Overview pattern
- `/ui-kit/examples/data-management` — List pattern
- `/ui-kit/examples/settings` — Settings pattern
- `/ui-kit/examples/system-activity` — Single-page pattern
- `/ui-kit/examples/chatbot` — Sidebar drawer pattern

The example pages support Light/Dark themes, English/Persian content, RTL layout, and optional spacing guides.
