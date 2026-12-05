# Alex Pham · VOL. I — ORIGINS

An interactive software engineering portfolio with a pixel-art town and a conventional portfolio view. Both use the same portfolio data.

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

- `src/App.tsx` owns screen transitions, overlays, sound preferences, and session progress.
- `src/game/GameCanvas.tsx` owns the Phaser instance. A typed bridge carries prompts and interactions to React and exposes input and session progress to scenes.
- `src/game/town/` defines the 16×16 terrain, decoration, collision, and foreground layers. Building directories contain interior layouts and their pixel art.
- `src/game/player.ts`, `npc.ts`, and `interactionMarkers.ts` handle shared movement, facing, and interaction behavior. `roomCamera.ts` fits the four fixed-camera interiors.
- `src/portfolioData.ts` supplies shared professional content and contact links. In-world flavor dialogue lives in `src/game/dialogues.ts` and `src/game/npcData.ts`.
- `public/assets/Alex-Pham-Resume.pdf` is the résumé used by both views. The VT323 license is in `public/OFL-VT323.txt`.

The current scene, dialogue counters, and discovered projects live in memory for the session. The hidden encounter records discovery in browser storage if storage is available.

## Deploy

Build with `npm ci` and `npm run build`, then publish the contents of `dist/` to GitHub Pages or another static host. Point the Pages publishing workflow or branch artifact at `dist/`. Vite’s relative base supports both root and repository-subpath deployments. After publishing, load the title directly, open the portfolio, and verify the résumé from the deployed URL.
