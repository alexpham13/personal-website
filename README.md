# Alex Pham · VOL. I — ORIGINS

My portfolio and a small RPG town. The game and traditional portfolio read from the same data. The site uses React, TypeScript, Phaser, and Vite.

## Run locally

Use Node.js 22.18 or later. The tests use Node’s built-in TypeScript support.

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
npm run preview
```

## Controls

| Action | Controls |
| --- | --- |
| Move | W/A/S/D, arrow keys, or the touch D-pad |
| Interact | E, Space, a nearby interaction marker, or the touch action button |
| Advance dialogue | E, Space, or tap the dialogue box |
| Open the game menu | Escape or MENU |
| Read the traditional portfolio | Skip to Portfolio from the title screen or View Portfolio in game |

The first press during typing fills in the current page. The next advances or closes it. Escape dismisses dialogue. The traditional portfolio’s Return to Game button resumes the current scene. Sound is opt-in.

## Architecture

- `src/App.tsx` manages screen transitions, overlays, sound, and session state.
- `src/ui/` contains the title and in-game React controls. `src/portfolio/` contains the traditional view, shared links, and portfolio data.
- `src/game/` owns the Phaser instance, movement, NPC interactions, and camera. The town and each interior keep their scene and artwork together. A typed bridge connects Phaser to React.
- `src/assets/` contains the pixel art and local VT323 font. `public/` contains the résumé and font license.
- `tests/` checks door reachability, encounter logic, and the bundled résumé.

The current scene, dialogue counters, and discovered projects live in memory for the session. The hidden encounter records discovery in browser storage if storage is available.

## Deploy

Production runs at [alexpham13.github.io/personal-website/](https://alexpham13.github.io/personal-website/).

1. In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** under **Build and deployment → Source**.
2. Make sure the repository's Actions policy allows the official GitHub actions used in `.github/workflows/deploy.yml`. If the `github-pages` environment has branch restrictions, allow `main`.
3. Push to `main`. The workflow installs from the lockfile, runs lint and tests, builds the site, and deploys `dist/`. Check the **Actions** tab for the result. You can also run the workflow manually from `main`.

Vite builds production links under `/personal-website/`. After building locally, run `npm run preview` and open `http://localhost:4173/personal-website/` to test the production path. Portfolio section links use URL fragments and can be opened directly or refreshed on static hosting. Game position stays in memory when switching views and resets on a full reload. The deployed assets include the public résumé. The workflow requires no repository secrets.
