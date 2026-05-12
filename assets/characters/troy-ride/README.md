# Troy Ride

Troy Ride is a tiny road-construction robot companion with a yellow hard hat.

This folder is the curated source-of-truth copy for the finished sprite asset.
Application repos should consume the package at `packages/troy-ride` instead of
linking directly to these files.

## Files

- `codex-pet/pet.json`: Codex custom pet manifest.
- `codex-pet/spritesheet.webp`: canonical 1536x1872 WebP spritesheet.
- `qa/contact-sheet.png`: visual review sheet from the hatch run.
- `qa/validation.json`: deterministic atlas validation output.
- `manifest.json`: source metadata and package pointer.

## App Integration Rule

Use `@sprite-creation/troy-ride` when putting Troy Ride into an app. Keep
app-specific placement, milestone mapping, and UI behavior in the app repo.
