# Device release checklist

- [ ] Compare the countdown on the Home Screen with Kyiv time before and after a transition. Verify narrow square layouts with today and tomorrow visible.
- [ ] Refresh several widgets together, then compare their schedule and cache labels after a network interruption.
- [ ] Refresh eight saved profiles together, including queues using different sources. Confirm a second widget does not remove a scheduled reminder while the first reloads.
- [ ] Check a long region name, multiple outages, and warning text on a small screen.
- [ ] Compare today and tomorrow in both chart styles on large widgets. Verify the evening preview returns to today after a schedule change.
- [ ] Fresh install and migration from 6.0 on iPhone.
- [ ] Compare Zakarpattia group 5.2 with the latest utility schedule.
- [ ] Test at least one utility per source format, including JSON, YASNO, Mykolaiv and Rivne.
- [ ] Cover cancelled schedules, emergency mode, missing data, offline mode, and midnight rollover.
- [ ] Verify the small, large, and extra-large rings, medium bars, and Lock Screen widgets in standard and tinted appearance.
- [ ] Compare both screens before and after a half-hour transition. Record any iOS delay. Verify the cached tomorrow label and the inline message when restoration time is unknown.
- [ ] Check iPad and Mac Continuity when devices are available.
- [ ] Verify a test notification, a scheduled reminder, and cancellation after a schedule change.
- [ ] Configure separate themes for two groups and verify settings export and import.
- [ ] Verify emergency suspension and resumption with a test calendar, including ongoing and unrelated events.
- [ ] Enable, resync, and disable a test calendar. Verify unrelated events stay intact.
- [ ] Test GitHub Release installation, update, and backup recovery with a test repository.
- [ ] Run Source health (live) and inspect the report. Data-center access failures need separate checks on the device.
- [ ] Verify reported storage sizes, cache clearing, retained group settings, and fetching a fresh schedule.
- [ ] Cancel reset at every step, then perform a full reset on a test copy. Verify unrelated scripts and notifications stay intact.
- [ ] Test cleanup of Svitlo events in a separate calendar and verify behavior when calendar access is denied.
- [ ] Verify that saved Kirovohrad and Chernivtsi profiles show “Без джерела” without network requests. Compare Mykolaiv slots to the utility table. Check unknown intervals when the daily plan is incomplete.

Record the date, device model, and Scriptable version for each check. Verify critical schedules with the utility.
