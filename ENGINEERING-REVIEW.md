# Origins pre-production engineering review

## Scope and findings

The repository is a static React and Phaser application with shared portfolio data. React owns navigation, overlays, sound and session state. Phaser owns rendering, player movement, collisions and scene-specific objects. The existing split is worth keeping. The main maintenance issues were duplicated room sizing and teardown, a game renderer that continued updating behind the portfolio, input events that could overlap in one frame, and stale template documentation and assets.

The portfolio already had separate project, experience, education and contact views. The former Achievements navigation and town signs had already been removed in the working tree. Those edits were carried forward. Legacy pending-content filters survived even though there were no pending entries left.

## Changes and file guide

| Area | Files | Reason |
| --- | --- | --- |
| Interior camera | `src/game/roomCamera.ts`, Lab, Office, University and Post Office scenes | Centralize native pixel sizing, centering, shadow tracking and scene shutdown cleanup. My House and town retain their own tracking behavior. |
| Game lifecycle | `src/App.tsx`, `src/game/GameCanvas.tsx` | Pause the Phaser game while the traditional portfolio is open. Resume the existing scene and position on return. |
| Controls | `src/game/player.ts`, `src/TouchControls.tsx`, `src/App.css` | Prevent a touch interaction from moving the player on the same frame, ignore secondary pointers on the D-pad, respect editable controls, preserve native Space activation on links and buttons, and make game control focus easier to see. |
| Content | `src/Portfolio.tsx`, `src/portfolioData.ts`, `src/game/dialogues.ts` | Remove unused pending-state branches and obsolete Post Office introduction data. Name Swift and SwiftUI on the clipboard project, matching the linked project repository. Keep NPC dialogue and known accomplishments intact. |
| Static files | `public/`, `src/assets/` | Remove unused starter SVGs and the unused starter hero image. Custom art and the public résumé were retained. |
| Maintenance | `README.md`, `package.json`, `tests/game.test.mjs` | Replace template instructions, document static deployment, and add three regression tests using Node’s built-in runner. |

The visual changes are limited to game control focus styling. Safari showed the existing pixel-art room, dialogue, and portfolio palette carrying through the reviewed flow. The pass did not reskin buildings or redraw characters without a verified defect.

## Performance

Vite reported approximately **1,710.61 kB minified / 479.96 kB gzip** before this pass and **1,709.48 kB / 479.95 kB gzip** afterward for the main JavaScript file. That is effectively unchanged for transfer size. The material behavioral change is that Phaser’s pause API stops scene updates and rendering while the portfolio covers the game. CPU usage and frame time were not profiled. The bundle-size warning remains.

## Validation

- **Automated** — `npm test` passed all three tests. They cover tile-based reachability to all five doors and the safe backyard return, encounter thresholds at both ends of the 15–40 step range, stationary and out-of-grass movement, cooldown, repeats, every designated grass tile, battle exit branches, and the source PDF signature. `npm run build`, `npm run lint`, and `git diff --check` passed.
- **Safari** — Loaded the title, entered Origins Town and the Post Office, exercised mailman menu and farewell, switched to the traditional portfolio and resumed the room, viewed contact at a narrow browser width, and opened the résumé PDF. The Post Office exit prompt was observed. The completed exit transition was not reconfirmed on this pass.
- **Chrome guest** — Opened the traditional portfolio directly from the title, used Explore Origins, reopened the portfolio from town, downloaded the résumé, and compared the downloaded file byte for byte against the source.
- **External links** — The GitHub profile and all five linked project repositories responded. InternTrack AI returned HTTP 200. This validates the public destination, not authentication or application features. LinkedIn and Instagram were present with their configured destinations in the Safari contact menu. Public fetches did not independently verify those two profiles during this pass.
- **Dependency and public-data review** — The online production dependency audit reported zero known vulnerabilities. The tracked-file scan found no environment files or private keys. Contact links and the résumé are public by design. The hidden encounter uses guarded browser storage for the discovery flag, while session dialogue and movement state are held in memory.

## Remaining verification

A release candidate still needs a full room-by-room visual and runtime-console sweep, a physical iOS and Android touch test, browser verification of every building exit and repeat NPC interaction, an interactive replay of LeEncounter in both browsers, and a deployed GitHub Pages refresh and résumé smoke test. The closed or unavailable storage path was reviewed in code rather than exercised through browser privacy settings. No code was committed, pushed, or deployed.
