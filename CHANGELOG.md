# Changelog

## 6.4.0

**A clearer Home Screen**

- Put the next outage or restoration first and group the region and queue in a compact header.
- Move the daily total into the large ring and list later outages separately.
- Render Home Screen ring labels with native text, without outlines. Remove the redundant 24-hour caption and improve marker visibility on light backgrounds.
- Preview a complete, fresh schedule for tomorrow once no more outages are planned today, even before 18:00. Keep today's chart if the forecast is missing or outdated.
- Compare labeled charts on large widgets. Only today's graph shows the current time.
- Keep the side labels readable and separate the time marker from the ring in tinted mode.
- Home Screen layouts were reviewed on iPhone using the Zakarpattia schedule. Background updates and other device configurations may vary.

## 6.3.2

**Today and tomorrow**

- See the next planned outage as a full interval and follow a live countdown to the next change.
- Compare two days on large widgets. Smaller widgets can preview tomorrow after 18:00 Kyiv time when today’s remaining schedule is clear.
- Read the full time on the Lock Screen ring. The wider rectangular chart shows the outage interval above the timeline.
- Switch to the Lite menu for quick access to everyday settings. Existing profiles and integrations are preserved.

**Schedule accuracy**

- Prioritize current and upcoming outages. Show possible outages separately and flag cached or incomplete schedules.
- Handle midnight, Kyiv daylight saving changes and revised schedules. Change notifications include updated hours.
- Share requests between profiles, protect concurrent cache writes and preserve unrelated calendar events and reminders.
- Keep Chernivtsi and Kirovohrad listed without active feeds. Check release file size and SHA-256 when available.

## 6.3.1

- Show centered 24-hour rings with the current status in both tall iPhone widgets. Previous default bar layouts follow the current size-based layout.
- Restore Chernivtsi and other regions without feeds to the catalog under the same “без джерела” label.
- Include the release version in installable asset filenames. Keep a compatibility JavaScript asset for older in-app updaters.
- Pass 223 automated tests. Verify the new tall layouts on an iPhone.


## 6.3.0

- Add an automatic chart layout with a larger 24-hour ring for the small and large Home Screen widgets. Keep explicitly selected layouts.
- Show only the status above the Lock Screen clock. Add hour labels below the rectangular widget chart.
- Fit wide charts within iPhone widgets and place the outage list next to the graph.
- Rebuild schedule processing, adapters, storage, and native Scriptable layouts with the same cache and settings formats. Recover valid backups after corruption and keep unrelated calendar entries during sync.
- Pause the Chernivtsi integration after repeated HTTP 403 responses. Show only regions with configured sources during setup.
- Pass 220 automated tests. The new ring layout still needs a physical-device check.

## 6.2.5

- Show “До кінця дня” (“Until the end of the day”) when the schedule confirms power through midnight.
- Show the next known outage tomorrow separately in Home Screen and rectangular Lock Screen widgets.
- Use compact text in smaller widgets. Retain the first-launch fix introduced in 6.2.3.
- Passed 202 automated tests. The new layout and package import still need a physical-device check.

## 6.2.2

- Configured the official GitHub repository for updates, links, and bug reports.
- Updated the documentation and the default repository URL test.

## 6.2.1

- Added a bug report menu with optional diagnostic copying and a configurable donation link via `SUPPORT_URL`.
- Added contributor and project handoff documentation.
- Passed 165 Node.js tests, including four new bug reporting cases.

## 6.2.0

- Added cache and history cleanup with a shared 5 MB budget for disposable data.
- Added storage reporting, manual cleanup, legacy data removal, and a three-confirmation reset.
- Added optional cleanup of old Svitlo calendar events.
- Added experimental Kirovohrad sources and corrected official links for Volyn and Sumy.
- Ran 161 Node.js tests. End-to-end network and device validation remained pending.

## 6.1.0

- Added per-group themes and settings export and import.
- Added opt-in Apple Calendar sync and estimated restoration reminders.
- Added schedule change history, manual source checks, and a daily source workflow.
- Added a direct Rivne source with fallback and experimental Chernivtsi support.
- Ran 138 Node.js tests. Live network and physical-device checks were pending.

## 6.0.0

- Rebuilt the schedule model, parsers, networking, notifications, UI, and menus. Retained the 5.5 source catalog and palettes.
- Isolated source caches and selected schedules per group. Preserved cache timestamps and tracked publication age separately from request time.
- Handled empty and incomplete schedules separately. Skipped writes for identical JSON, cached failed requests within the refresh interval, and imported 5.x settings without overwriting legacy files.
- Reworked the circular chart with aligned outer radii and a side-by-side layout.
- Preserved profiles, notifications, customization, planning, and confirmed GitHub updates with backup.
- Ran 112 new Node.js tests. Network and visual-rendering checks were outside that run.
