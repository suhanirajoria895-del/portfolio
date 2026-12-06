# Plenum product screen

The live Plenum prototype at `/work/spatial/live/`: one store model with three modes.

- **Plan:** elements on the model with owner, status and what Plenum predicts; zones; changes today; the road to opening with a late-device warning.
- **Walk the visit:** play, pause and scrub one visit (or a crowd); five clashes appear at their second and route to one owner; layer toggles.
- **After opening:** planned and real paths, predicted and real stay per zone, visitors by hour, data sources.

People, brand and numbers are illustrative.

## Files

- `template.html`: the whole screen (HTML, CSS, JS). `__POINTS__` is replaced at build time.
- `points.json`: overlay points in normalised image coordinates, projected from the Blender camera (`design-assets/plenum-store/project_points.py`, local only).
- `build.py`: writes `public/work/spatial/live/index.html`.
- `capture.cjs`: re-captures `public/work/spatial/screen-*.png` (convert to webp after).

Assets in `public/work/spatial/live/`: `store.webp` (Blender render of the store, CC0 Poly Haven assets), Instrument Sans fonts, `plenum-icon.svg`.

## Deep links

`?mode=plan|walk|after`, `?t=225` (seconds), `?crowd=1`, `?issue=1..5`, `?el=wall|till|spk|spots|tabs|plinth|tree`, `?hour=10..21`, `?play=1`.

## Run

```
python3 tools/plenum-ui/build.py
node tools/plenum-ui/capture.cjs
```
