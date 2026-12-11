# Changelog

## 6.3.0

- Rebuilt schedule processing, source adapters, file storage, and native Scriptable layouts with the existing cache and settings formats.
- Added a time scale to the rectangular Lock Screen widget. Improved ring labels on the Home Screen, the time marker, and the bar legend.
- Recover valid backups after corrupted settings or cached schedules. Keep unrelated calendar entries when reconciling planned outages.
- The Chernivtsi integration remains experimental. The rewritten layouts, calendar, and updater still need physical-device checks.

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
