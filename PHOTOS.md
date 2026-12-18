# Replacing the AI product photos with real ones

The current product images are AI-generated. Replace them with real photos of
your own parts — just **save the new photo with the same file name in the same
folder** and redeploy. No code changes needed.

## How to shoot (phone camera is fine)
- Plain white or light-grey background (a sheet of A3 paper curved up a wall works)
- Daylight from a window or two lamps from the sides, no flash
- Part fills ~70% of the frame, shot slightly from above (about 30°)
- Square crop, at least **1200 × 1200 px**, saved as `.jpg`
- Clean fingerprints off polished SS before shooting

## Status (Dec 2026)
Real photos from your IndiaMART listing are now used (background cleaned, WIN brand tag added) for:
ball valves, needle valves, manifold valves, condensate pot, high-pressure fittings, tube fitting male branch tee,
plus extra gallery photos in `public/images/products/gallery/`.

Still AI images (replace these first with real photos):
| File | Problem |
|------|---------|
| `public/images/products/non-return-valve.jpg` | Doesn't look like your check valve |
| `public/images/products/valve-fittings.jpg` | Random mix of parts |
| `public/images/products/thermowells.jpg` | Odd brass pieces mixed in |
| `public/images/products/tube-fittings/double-ferrule.jpg` | Two plain rings, not a front + back ferrule set |
| `public/images/products/tube-fittings/tube-plug.jpg` | Looks like a nozzle |
| globe-valve, gate-valve, air-header, syphon, quick-release-coupling, other tube fittings | Look right, but are not your parts |

Send new photos to Claude and they will be cleaned up and branded the same way.

## All product photo files
Main products (`public/images/products/`): manifold-valves, ball-valves, needle-valves,
globe-valve, gate-valve, non-return-valve, tube-fittings, pipe-fittings,
high-pressure-fittings, valve-fittings, quick-release-coupling, condensate-seal-pot,
air-header, syphon, thermowells.

Tube fittings range (`public/images/products/tube-fittings/`): one file per fitting,
named after the fitting (e.g. `male-connector.jpg`, `union-elbow.jpg`).

Site photos (`public/images/`): `workshop.jpg` (your own machine shop / CNC — a real photo
here builds the most trust), `hero-refinery.jpg` (background, stock is fine).
