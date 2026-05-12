# Mini Derek Package

Reusable Mini Derek assets and a tiny browser runtime for product apps.

## Install From This Repo

```bash
npm install "file:C:/AI/sprite-creation/packages/mini-derek"
```

On another machine, clone `https://github.com/derek-betz/sprite-creation` first,
then point the app at that machine's cloned `packages/mini-derek` folder.

## Use In A Web App

```js
import {
  MiniDerekAnimator,
  miniDerekManifest
} from "@sprite-creation/mini-derek";
import "@sprite-creation/mini-derek/style.css";

const host = document.querySelector("#mini-derek");
const miniDerek = new MiniDerekAnimator(host, {
  state: "idle",
  scale: 0.5
});

miniDerek.setState("waving");
console.log(miniDerekManifest.animations);
```

The runtime is deliberately small and framework-agnostic. React, Vue, Svelte,
desktop webviews, and plain HTML apps can all mount it into an ordinary element.

## Exports

- `@sprite-creation/mini-derek`: runtime helpers and metadata.
- `@sprite-creation/mini-derek/style.css`: optional base CSS.
- `@sprite-creation/mini-derek/spritesheet.webp`: raw spritesheet asset.
- `@sprite-creation/mini-derek/manifest.json`: animation manifest.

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

`assets/characters/mini-derek/codex-pet/spritesheet.webp`
