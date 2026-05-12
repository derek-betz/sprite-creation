# Compass Package

Reusable Compass assets and a tiny browser runtime for product apps.

## Install From This Repo

```bash
npm install "file:C:/AI/sprite-creation/packages/compass"
```

On another machine, clone `https://github.com/derek-betz/sprite-creation` first,
then point the app at that machine's cloned `packages/compass` folder.

## Use In A Web App

```js
import {
  CompassAnimator,
  compassManifest
} from "@sprite-creation/compass";
import "@sprite-creation/compass/style.css";

const host = document.querySelector("#compass");
const compass = new CompassAnimator(host, {
  state: "waiting",
  scale: 0.5
});

compass.setState("review");
console.log(compassManifest.animations);
```

The runtime is deliberately small and framework-agnostic. React, Vue, Svelte,
desktop webviews, and plain HTML apps can all mount it into an ordinary element.

## Exports

- `@sprite-creation/compass`: runtime helpers and metadata.
- `@sprite-creation/compass/style.css`: optional base CSS.
- `@sprite-creation/compass/spritesheet.webp`: raw spritesheet asset.
- `@sprite-creation/compass/manifest.json`: animation manifest.

## Animation States

- `idle`
- `running-right`
- `running-left`
- `waving`
- `jumping`
- `failed`
- `waiting`
- `running`
- `review`

## Source Asset

The curated source copy lives at:

`assets/characters/compass/codex-pet/spritesheet.webp`
