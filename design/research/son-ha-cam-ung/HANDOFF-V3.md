# SON HA 02 V3 — integration receipt
## Versions
- Basis R2 01: 345 exact files and PR69 a0b7b1db101481ff4affd2a86f630ae2f7e6bdd5.
- V2: 351 native dist files, independently exercised real 1366/1920 route and full 100s demo. Play archive SHA 8ce0dfd3f9aa09ddbdab9bc3acafc9646bd43321b0afec162438046c0224817b, preserved in previous-v2.
- V3: final localized render-only change from V2 in sonha-world.js, SHA ba30bf0a3bf590c2c51ba3ed154eff0b250f5851c8c8bc0a170ec5066749b4a6. Dry mineral fracture on original painted rock and visible mineral sediment on the open road. No geometry/collision/clock/resident/inputs changed. Reviewers compared actual native camera crops, and parent approved. Dist 351, 340 unchanged from R2, 5 modified + 6 new, none removed.
- PLAY V3 ZIP: Thien-Menh-Thien-Uy-02-Son-Ha-V3-Windows.zip (25,566,484 bytes), SHA 747ced7e2b186306fc0b99eb3bb31d2754df9de3bcf567ea51250faf1e234c1a. CRC and all 355 inner SHA entries verified; extraction independently verified. Exact extracted package used for final browser video.
- Dist SHA manifest file: dist-sha256.txt, SHA 5d2e3e2193695813a9148958d16936c7363cffd328b8ae658b48c78dbfbf577b. Source manifest: changed-files.json SHA 0b3bf1aafaf72bbfc015faa54bf90b9e901fe6384b88aec9cb290cf2cc7793a7. Restore exercised from exact R2 with 345/345 input and 351/351 output checks.

## Process and fallback
If Git cannot carry binary payload directly, the only new binary is assets/thien-uy/eye-khai-muc.webp (38,584 bytes); source byte SHA in manifest, can carry base64 chunks. Reconstruct from exact R2 first, then verify and copy payload. The prior R2 capsule remains the authority for that baseline, not new main/Claude candidates.
All files needed for isolated play are already inside PLAY. Do not copy any test profile/user storage to a real user. The source restore refuses an existing destination.
