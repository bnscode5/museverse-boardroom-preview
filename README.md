# MUSEVERSE — Boardroom Preview

## Layout basis
This preview uses the exact MUSEVERSE office layout image supplied by the user in this conversation.
- `assets/layout-source-original.png`: original uploaded image (1536 × 865).
- `assets/museverse-stage.png`: stage-sized background (1376 × 768), fitted with a minimal vertical crop to preserve isometric proportions.

The room architecture and existing furniture are treated as a fixed background. The Boardroom prototype is layered only over the open central floor.

## Run locally
Open `index.html` in a modern browser. No build step or external dependency is required.

## Deploy to Vercel Preview
Import this folder/repository into Vercel as a static site:
- Framework Preset: Other
- Build Command: leave empty
- Output Directory: `.`
- Install Command: leave empty

`vercel.json` contains static-site routing settings.

## Important prototype notes
- This is a visual/layout prototype, not a production-ready character seating system.
- Chair components are separate image files, but their transparent edges, pivots, relative scale, and occlusion still need visual QA.
- The NW chair pieces currently use mirrored SE source art as a temporary orientation placeholder.
- Verify the actual browser render before approving the six-seat arrangement.
- `preview/layout-reference.png` is the source layout reference, not a screenshot of the HTML render.
