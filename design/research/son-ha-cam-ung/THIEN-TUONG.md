# Sơn Hà Cảm Ứng — Thiên tượng đồng thời, source notes

## Design rationale

A single physical disturbance is more expressive than several unrelated effects. The premonition starts near the northern pines, where ordinary birds leave the canopy at t=13–22 s before the opening. Local vegetation twists first towards the source during the inhale, then the same pressure wave travels west/south; roots remain anchored because the offset is a signed shear about each native sprite foot, not a global positional shake. The main cloudbank darkens directionally, low vapor moves down into the valley, and the pressure front casts a soft world-coordinate shadow across ground and roofs. The stream wave traverses the actual surveyed banks upstream-to-downstream and is river-clipped. A few Bạch Hoa petals depart their actual native canopy as an observable consequence of wind. At t=36 the rockfall consequence is anchored to the same world-agent bridge approach at tile (5.15,14.45); a short mineral dust plume rises from the point and dissipates, while collision/aftermath are owned by the world module rather than the atmospheric renderer.

No forced camera motion, flash, artificial red screen, constant glow, random event state, save mutation, task coupling or paid resources. Only original code and the existing baseline assets are used. Reduced-motion mode suppresses moving canopy/petal/bird animation while retaining bounded world-phase visual cues.

## Module/API

`sonha-atmosphere.js` final SHA-256 `41d834e44ff0b70acad41fbdd1487403e8638a8852bca803aca6549f1558b00f`.

Shared world clock object event.t, in seconds (0–240); caller uses the same timestamp for terrain, creature, sound and collision. Copy module into native `ui/world/`, alongside layout.js/water.js. Functions:
- `sonhaSway(event,o,time)` additive signed shear of native pine/bamboo/spirit-tree, use with existing ctx.transform only when movement FX enabled.
- `drawSonhaValley(c,event,{VW,VH,moving,light})` after creature and before foreground ridge, while ctx uses original background master coordinates. The fallback `drawSonhaSky` is not needed when this valley API is called.
- `drawSonhaGround(ctx,event,{light,moving})` after native groundLight.
- `drawSonhaWater(ctx,event,{light,moving})` after native water renderer, before bridge.
- `drawSonhaBirds(ctx,event,{light,weather,moving})` returns true when the fleeing/absent bird interval replaces the native bird pass.
- `drawSonhaAir(ctx,event,{light,moving,tracePoint})` after actual props/actors and before markers. tracePoint defaults to project(5.15,14.45); don't change it unless the world hazard itself moves.

## Iteration and visual evidence
- Initial proof native R2 copy: phase 0 isolated ordinary scene, t17/25 premonition, t30/33/39 pressure and t66 rest. The effect was too subtle and the river crests were too uniformly straight. Rejected.
- R2 atmosphere increased existing tree shear, replaced water crest lines with broken tapering glints, introduced 14 Bạch Hoa petals and a moving ground/roof shadow. Still too subtle.
- R3 strengthened the same pressure front rather than accumulating effects, increased local sky/roof shadow, added a short rising mineral-dust plume at the actual hazard point. Same-camera R3 proof t5/32/38/45 in `proof/R3-phase-*.png` (actual Chromium frame screenshots of a copied native R2 patched only by atmosphere). The pressure became visible; peak pale mist still reduced eye contrast.
- R4 moved the pale expelled mist lower into the valley and kept the higher dark cloud shading out of the eye region. `proof/R4-phase-32.png`, `proof/R3-phase-32-eye.png` vs `proof/R4-phase-32-eye.png` show improved visible amber pupil/brow while the horizon stays dark. Both cropped comparison images are documentation (not game view); the base screenshots are unaltered browser captures.

Proof captures: real Chromium 1366x768 in Linux on separate synthetic profiles, native spawn and ordinary game camera. No attempt to alter product data. R3 4 phases, R4 peak test all without pageError. The module alone cannot establish creature movement, NPC behaviour, path consequence or the player's emotion; those are integrated/tested separately by builder and independent review. No physical Windows validation by this atmospheric subtask. This proof copy is 26MB redundant R2; exclude `proof/dist/` from the FULL archive. Preserve this README, final module, proof scripts/reports/screenshots needed, and the final integrated candidate in its own PLAY archive.

Numerical sanity: native northeast bamboo coordinates (15.7,4) reach peak shear .144 at t≈32.17; far southwest bamboo (4.5,19) reach the same peak at t≈34.36, a 2.19s delay; t0/5/11/55/85/239 shear exactly zero. Inhale shear is negative at t26 nearest source (draws canopy towards creature). This is phase geometry evidence, not a measure of perceived atmospheric power.
