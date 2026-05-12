# Using Reusable Pets In Apps

Troy Ride and Mini Derek are distributed from this repo through `packages/`.

## Recommended Consumption

Clone this repo on the target machine:

```bash
git clone https://github.com/derek-betz/sprite-creation
```

Then install the pet package into an application from that local clone:

```bash
npm install "file:C:/AI/sprite-creation/packages/troy-ride"
npm install "file:C:/AI/sprite-creation/packages/mini-derek"
```

Use the equivalent local clone path on non-Windows machines.

## Troy Ride

```js
import { TroyRideAnimator } from "@sprite-creation/troy-ride";
import "@sprite-creation/troy-ride/style.css";

const host = document.querySelector("#troy-ride");
const troy = new TroyRideAnimator(host, {
  state: "idle",
  scale: 0.5
});

troy.setState("waiting");
```

## Mini Derek

```js
import { MiniDerekAnimator } from "@sprite-creation/mini-derek";
import "@sprite-creation/mini-derek/style.css";

const host = document.querySelector("#mini-derek");
const miniDerek = new MiniDerekAnimator(host, {
  state: "idle",
  scale: 0.5
});

miniDerek.setState("waving");
```

## Codex Pet Install

To install one of these pets into Codex from a fresh clone:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install-codex-pet.ps1 -Pet mini-derek
powershell -ExecutionPolicy Bypass -File scripts/install-codex-pet.ps1 -Pet troy-ride
```

The script copies the selected pet into `$HOME/.codex/pets/<pet-id>`. Choose it
from Codex Settings -> Appearance -> Pets after restarting Codex.

## Placement Guidance

Use these sprites as friendly status companions, not random mascot layers.
Good placements are:

- progress/status regions
- empty states
- review or processing panels
- small docked assistants near a task workflow

Avoid:

- floating over primary controls
- blocking content
- using a pet as a full-screen loader unless the app is intentionally playful
- coupling app code to files inside `assets/`

## State Mapping

Map app state to animation state in the app repo:

- `idle`: ready or no active work
- `waiting`: queued, paused, or waiting for input
- `running`: active background work
- `running-right`: directional progress when movement matters
- `running-left`: directional return or backtracking when movement matters
- `review`: inspecting, validating, or checking output
- `waving`: greeting, first-run, or success acknowledgement
- `jumping`: brief positive moment or celebratory transition
- `failed`: failed, blocked, or needs attention

## Ownership Rule

`sprite-creation` owns reusable assets, manifests, runtime helpers, and
prototype notes. The target app owns layout, task-state mapping, accessibility
copy, and any product-specific behavior.
