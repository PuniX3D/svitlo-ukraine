# Device release checklist

- [ ] Fresh install and migration from 6.0 on iPhone.
- [ ] Compare Zakarpattia group 5.2 with the latest utility schedule.
- [ ] Test at least one utility per source format, including JSON, YASNO, Mykolaiv, Rivne, and Kirovohrad.
- [ ] Cover cancelled schedules, emergency mode, missing data, offline mode, and midnight rollover.
- [ ] Verify the small, large, and extra-large rings, medium bars, and Lock Screen widgets in standard and tinted appearance.
- [ ] Check iPad and Mac Continuity when devices are available.
- [ ] Verify a test notification, a scheduled reminder, and cancellation after a schedule change.
- [ ] Configure separate themes for two groups and verify settings export and import.
- [ ] Enable, resync, and disable a test calendar. Verify unrelated events stay intact.
- [ ] Test GitHub Release installation, update, and backup recovery with a test repository.
- [ ] Run Source health (live) and inspect the report. Data-center access failures need separate checks on the device.
- [ ] Verify reported storage sizes, cache clearing, retained group settings, and fetching a fresh schedule.
- [ ] Cancel reset at every step, then perform a full reset on a test copy. Verify unrelated scripts and notifications stay intact.
- [ ] Test cleanup of Svitlo events in a separate calendar and verify behavior when calendar access is denied.
- [ ] Compare both official Kirovohrad Telegram channels, including schedule edits and groups with unspecified intervals.

Record the date, device model, and Scriptable version for each check. Verify critical schedules with the utility.
