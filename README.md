<img src="assets/logo.svg" width="96" height="96" alt="Svitlo logo">

# Svitlo

A free Scriptable widget for scheduled power outages in Ukraine. Available in Ukrainian on iPhone and iPad.

**[Download Svitlo](https://github.com/PuniX3D/svitlo-ukraine/releases/latest)** · [Check coverage](#coverage) · [Releases](https://github.com/PuniX3D/svitlo-ukraine/releases) · [Українська інструкція](README.uk.md) · [Report a bug or suggest a feature](https://github.com/PuniX3D/svitlo-ukraine/issues/new/choose)

## Preview

<p>
  <img src="https://github.com/user-attachments/assets/d749131a-86ad-4a54-8764-a94b0a7d7946" alt="Svitlo on the iPhone Home Screen" width="540">
  <img src="https://github.com/user-attachments/assets/a3d1d7cc-8a0d-4cc4-a2f6-ef70a2f30f6f" alt="Svitlo on the iPhone Lock Screen" width="540">
</p>

iPhone screenshots from the chart preview used for v6.3.0. The example shows a past schedule.

In **Оформлення → Графік → За розміром віджета**, the small, large, and extra-large Home Screen widgets use a 24-hour ring. The medium widget uses bars.

## Install

1. Install [Scriptable](https://apps.apple.com/ua/app/scriptable/id1405459188) and open it once.
2. Open the [latest release](https://github.com/PuniX3D/svitlo-ukraine/releases/latest) and download its versioned `.scriptable` file from **Assets**. In Files, use **Share → Scriptable** to import it.
3. Run Svitlo in Scriptable and select your region, utility, and outage group.
4. Add a Scriptable widget to your Home Screen or Lock Screen and select Svitlo in the widget settings. Leave **Parameter** empty to use your main group.

If import is unavailable, copy the contents of the release’s versioned `.txt` file into a new script. To update an existing installation manually, replace the code in the existing script while keeping its name.

## Coverage

Svitlo displays published schedules for supported utilities. During emergency outages, actual conditions can differ from the schedule. Check your utility for the latest information. Sources are configured for 19 regions. Chernivtsi and other regions without a feed appear as **без джерела** in setup.

See [sources and attribution](README.uk.md#дані-та-покриття), [changelog](CHANGELOG.md), and the [MIT license](LICENSE).

[**Support Svitlo**](https://send.monobank.ua/jar/5q4FqMQ1k) via monobank. All features are free.
