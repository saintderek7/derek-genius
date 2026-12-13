# Derek Lochinski — Genius

A loud, tactile personal-site concept built around one very serious idea: Derek Lochinski is a genius.

## The good stuff

- Svelte 5 + SvelteKit 3, typed end to end
- PixiJS-powered “Genius Field” background that reacts to the pointer and clicks
- Custom editorial type system with Bricolage Grotesque and Instrument Serif
- Responsive layout, reduced-motion support, keyboard-friendly mobile navigation
- Interactive idea machine, concept studies, capability accordion, live UTC clock
- Zero template energy

## Run it

```sh
bun install
bun run dev
```

The dev server starts at `http://127.0.0.1:5173`.

## Checks

```sh
bun run check
bun run build
```

## Deploy

Pushes to `main` build the site with `@sveltejs/adapter-static` and deploy it to GitHub Pages through `.github/workflows/deploy.yml`. The workflow automatically sets the project-page base path to the repository name.

## Stack

- [SvelteKit](https://svelte.dev/docs/kit)
- [PixiJS](https://pixijs.com/)
- [Fontsource](https://fontsource.org/)
- [Bun](https://bun.sh/)

## Before launch

The contact email is currently set to `hello@dereklochinski.com` in `src/routes/+page.svelte`. Swap it for the real inbox if needed.
