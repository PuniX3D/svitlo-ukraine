# Contributor instructions

Read README.md, PROJECT-HANDOFF.md, CHANGELOG.md, and DEVICE-CHECKLIST.md before making changes. Use the current branch as the source of truth. Keep the widget UI in Ukrainian, free of ads, paywalls, analytics, and secret keys.

- Keep `Svitlo.js` self-contained and free of npm dependencies. Node.js tests access pure functions before `// END_CORE` and mock Scriptable APIs after it.
- Run `node --test test.mjs` before and after changes. Add a regression test for each bug fix. Keep existing coverage and distinguish automated, live network, and physical device checks.
- Prefer official structured data. Verify dates, completeness, groups, status, usage terms, and licenses. Preserve attribution and respect access controls. Treat unknown or possible outage intervals as uncertain.
- Use Europe/Kyiv. Account for midnight, changing schedules, emergency mode, and stale or incomplete data. Keep the UI compact and readable under monochrome tint. Preserve profiles and Lock Screen formats.
- Keep source caches independent. The default refresh interval is 20 minutes, the disposable-data budget is 5 MB, and history keeps up to 40 entries for seven days. Preserve migration and confirmations for destructive actions. Protect unrelated files, calendar events, and notifications.
- Fetch updates from the configured trusted repository. Require confirmation, keep a backup, and avoid executing downloaded code during installation. Describe format validation accurately. Keep tokens and private data out of the repository.
- Open issue reports only at the user's request and share diagnostics only with consent. Keep in-app support voluntary and confined to the menu. Use owner-confirmed URLs for `PROJECT_REPO` and `SUPPORT_URL`.
- For releases, align the version constant, header comment, README, changelog, tests, and tag. Attach `Svitlo-vX.Y.Z.scriptable`, `Svitlo-vX.Y.Z.txt`, `Svitlo-vX.Y.Z.js`, and the legacy `Svitlo.js` update alias. Document unverified scenarios. Keep code changes focused.
