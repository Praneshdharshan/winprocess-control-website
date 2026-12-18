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

## Fix first (these look wrong / unrealistic)
| File | Problem |
|------|---------|
| `public/images/products/tube-fittings/double-ferrule.jpg` | Shows two plain rings — a real set is a tapered front ferrule + short back ferrule |
| `public/images/products/tube-fittings/tube-plug.jpg` | Looks like a nozzle, not a tube plug |
| `public/images/products/non-return-valve.jpg` | Dark, unclear black parts — doesn't look like an SS check valve |
| `public/images/products/valve-fittings.jpg` | Random mix of parts, nothing recognisable |
| `public/images/products/high-pressure-fittings.jpg` | Brass/zinc blocks — show your SS high-pressure elbow/tee/cross |
| `public/images/products/thermowells.jpg` | Odd brass/gold pieces mixed in |
| `public/images/products/tube-fittings/male-run-tee.jpg`, `bulkhead-male-connector.jpg`, `equal-tee.jpg`, `male-branch-tee.jpg` | Fake engraved text ("316SS 5000 PSI") that doesn't match your ratings |

## All product photo files
Main products (`public/images/products/`): manifold-valves, ball-valves, needle-valves,
globe-valve, gate-valve, non-return-valve, tube-fittings, pipe-fittings,
high-pressure-fittings, valve-fittings, quick-release-coupling, condensate-seal-pot,
air-header, syphon, thermowells.

Tube fittings range (`public/images/products/tube-fittings/`): one file per fitting,
named after the fitting (e.g. `male-connector.jpg`, `union-elbow.jpg`).

Site photos (`public/images/`): `workshop.jpg` (your own machine shop / CNC — a real photo
here builds the most trust), `hero-refinery.jpg` (background, stock is fine).
