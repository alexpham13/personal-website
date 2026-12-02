# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Opening cinematic

The title scene uses the supplied seated portrait. CSS coordinates the fixed-camera 2.5-second production card and title fades while Phaser animates grass, stars, and water.

## Origins Town

Move with WASD or the arrow keys. Face a doorway or sign and press E or Space to read. The first press during a dialogue reveals the remaining text and the next closes the box. Escape also closes it.

The original 16×16 terrain sheet and original compact object atlas live under `src/assets/town/`. The town layout, collision tiles, and temporary dialogue sit in `src/game/town/map.ts`. Phaser uses four tilemap layers and sorts the player and upright objects by their ground position. The supplied player sheet remains in `src/assets/characters/player.png`.
