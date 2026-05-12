# Troy Ride Package

Reusable Troy Ride assets and a tiny browser runtime for product apps.

## Install From This Repo

```bash
npm install "file:C:/AI/sprite-creation/packages/troy-ride"
```

On another machine, clone `https://github.com/derek-betz/sprite-creation` first,
then point the app at that machine's cloned `packages/troy-ride` folder.

## Use In A Web App

```js
import {
  TroyRideAnimator,
  troyRideManifest
} from "@sprite-creation/troy-ride";
import "@sprite-creation/troy-ride/style.css";

const host = document.querySelector("#troy-ride");
const troy = new TroyRideAnimator(host, {
  state: "waiting",
  scale: 0.5
});

troy.setState("review");
console.log(troyRideManifest.animations);
```

The runtime is deliberately small and framework-agnostic. React, Vue, Svelte,
desktop webviews, and plain HTML apps can all mount it into an ordinary element.

## Exports

- `@sprite-creation/troy-ride`: runtime helpers and metadata.
- `@sprite-creation/troy-ride/style.css`: optional base CSS.
- `@sprite-creation/troy-ride/spritesheet.webp`: raw spritesheet asset.
- `@sprite-creation/troy-ride/manifest.json`: animation manifest.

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

`assets/characters/troy-ride/codex-pet/spritesheet.webp`
