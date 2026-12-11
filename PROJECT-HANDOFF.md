# Project handoff

Svitlo is a free Ukrainian-language Scriptable widget for published power outage schedules. The first version tracked Uzhhorod group 5.2. GitHub Releases provides stable builds and release candidates. Release candidates require a manual install.

## Repository map

- `Svitlo.js` is the standalone script. It separates pure schedule logic from the data store, adapters, native widgets, integrations, and menus.
- `test.mjs` contains Node.js tests with Scriptable mocks. Run `node --test test.mjs` with Node.js 22.
- `check-sources.mjs` runs live source checks. Keep the generated `source-status.json` out of commits.
- `.github/workflows/` contains CI, scheduled source checks, and a manually triggered release workflow. Use the candidate channel for device testing. The workflow builds the three versioned release files and the legacy JavaScript update alias from the same script after tests pass.
- [Device checklist](DEVICE-CHECKLIST.md) lists physical-device checks. [Ukrainian documentation](README.uk.md) covers the full installation flow, integrations, attribution, and feature details.

The release has sources for 19 regions, including the supported districts in Kirovohrad. Chernivtsi remains visible as a region without an active feed after repeated HTTP 403 responses. Check the current operator publication before treating an adapter's output as verified.

## Maintenance

Preserve group profiles, individual layouts, monochrome accessibility, and confirmed update and reset flows. The main widget should emphasize the group, planned state, next change, and total planned outage time.

The v6.3.1 suite contains 223 automated tests. Basic Zakarpattia display was previously shown on an iPhone. Physical-device layout, background updates, notifications, calendar sync, code updates, and behavior across all sources require separate checks. Prioritize those checks and reproducible fixes before publishing the next release.
