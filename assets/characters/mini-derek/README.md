# Mini Derek

Mini Derek is a compact muscular chibi version of Derek with dark wavy hair,
mustache, goatee, and a confident friendly expression.

This folder is the curated source-of-truth copy for the finished sprite asset.
Application repos should consume the package at `packages/mini-derek` instead
of linking directly to these files.

## Files

- `codex-pet/pet.json`: Codex custom pet manifest.
- `codex-pet/spritesheet.webp`: canonical 1536x1872 WebP spritesheet.
- `qa/contact-sheet.png`: visual review sheet from the hatch run.
- `qa/validation.json`: deterministic atlas validation output.
- `manifest.json`: source metadata and package pointer.

## App Integration Rule

Use `@sprite-creation/mini-derek` when putting Mini Derek into an app. Keep
app-specific placement, milestone mapping, and UI behavior in the app repo.
