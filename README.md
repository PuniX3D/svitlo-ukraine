<p align="center"><img src="assets/logo.svg" width="78" alt=""></p>
<h1 align="center">Svitlo · Світло</h1>
<p align="center">Scheduled power outages in Ukraine on your iPhone or iPad</p>
<p align="center">
  <a href="https://github.com/PuniX3D/svitlo-ukraine/releases/latest"><b>Download Svitlo</b></a> ·
  <a href="README.uk.md">Українською</a> ·
  <a href="#install">Install</a> ·
  <a href="https://github.com/PuniX3D/svitlo-ukraine/issues/new/choose">Report a problem</a>
</p>

**New in 6.4.0** · The new layout highlights one event and puts the daily total inside the large dial. Screenshots below show the previous 6.3.2 release.

<p align="center">
  <img src="https://github.com/user-attachments/assets/9146730b-3e08-41db-9b14-786d6588871b" alt="Next outage and daily timeline" width="23%">
  <img src="https://github.com/user-attachments/assets/a1d047e4-083d-4e4d-9cb3-a2eaa6577a07" alt="Large and small 24-hour rings" width="23%">
  <img src="https://github.com/user-attachments/assets/52f4badf-bbe1-4eb3-9fe8-fb8c61ad26b0" alt="Tall widget with outage intervals" width="23%">
  <img src="https://github.com/user-attachments/assets/8cbc157d-61f1-43c0-b4b5-4b73d783a9ab" alt="Lock Screen timeline and ring" width="23%">
</p>

*Version 6.3.2 on iPhone. The screenshots show an example schedule for Zakarpattia, group 5.2.*

**See when the next outage starts and ends.** Svitlo shows the published schedule for your group, a countdown and the total planned outage time. The interface is in Ukrainian. The widget runs in Scriptable and has no ads, subscriptions or analytics.

## Install

1. Install [Scriptable](https://apps.apple.com/ua/app/scriptable/id1405459188) and open it once.
2. Open the [latest release](https://github.com/PuniX3D/svitlo-ukraine/releases/latest) and download its versioned `.scriptable` file from **Assets**. In Files, use **Share → Scriptable** to import it.
3. Run Svitlo in Scriptable and select your region, utility, and outage group.
4. Add a Scriptable widget to your Home Screen or Lock Screen and select Svitlo in the widget settings. Leave **Parameter** empty to use your main group.

If import is unavailable, copy the contents of the release’s versioned `.txt` file into a new script. To update an existing installation manually, replace the code in the existing script while keeping its name.

## Reading the chart

Short bars mean power is scheduled to be on. Taller bars mark outages. On the ring, midnight is at the top and time moves clockwise. The pointer shows the time of the last redraw.

Large widgets can show both days. Smaller widgets can preview tomorrow once the utility publishes a fresh schedule and no more outages are planned today. A new outage brings today’s chart back on the next refresh.

Choose **Далі › → Спрощене меню · Lite** for a shorter menu. **Повне меню** brings back all settings.

## Coverage

Svitlo 6.4.0 connects to **19 operators across 18 regions** through 23 feeds. Regions without a working feed, including Chernivtsi and Kirovohrad, appear as **без джерела**. [View data sources](README.uk.md#дані-та-покриття) · [Check source health](https://github.com/PuniX3D/svitlo-ukraine/actions/workflows/sources.yml)

> Svitlo shows published plans. Emergency outages can change actual availability, and iOS can delay refreshes. Confirm critical times with your utility.

[Release history](CHANGELOG.md) · [MIT license](LICENSE) · [Support Svitlo via monobank](https://send.monobank.ua/jar/5q4FqMQ1k)
