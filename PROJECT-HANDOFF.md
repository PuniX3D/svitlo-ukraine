# Project handoff

Svitlo is a free Ukrainian-language Scriptable widget for published power outage schedules. The first version tracked Uzhhorod group 5.2. The published release is v6.2.2. GitHub Releases is the source for installable builds.

## Repository map

- `Svitlo.js` contains the source catalog, pure schedule model and parsers, cache, Scriptable UI, calendar, notifications, and update flow.
- `test.mjs` contains Node.js tests with Scriptable mocks. Run `node --test test.mjs` with Node.js 22.
- `check-sources.mjs` runs live source checks. Keep the generated `source-status.json` out of commits.
- `.github/workflows/` contains CI and scheduled source checks.
- [Device checklist](DEVICE-CHECKLIST.md) lists physical-device checks. [Ukrainian documentation](README.uk.md) covers the full installation flow, integrations, attribution, and feature details.

The release has adapters for 20 regions, including experimental Chernivtsi and Kirovohrad support. The Chernivtsi endpoint returned HTTP 403 during a live check. Check the current operator publication before treating an adapter's output as verified.

## Maintenance

Preserve group profiles, individual layouts, monochrome accessibility, and confirmed update and reset flows. The main widget should emphasize the group, planned state, next change, and total planned outage time.

The v6.2.2 suite contains 165 automated tests. Basic Zakarpattia display was previously shown on an iPhone. Physical-device layout, background updates, notifications, calendar sync, code updates, and behavior across all sources require separate checks. Prioritize those checks and reproducible fixes before publishing the next release.
