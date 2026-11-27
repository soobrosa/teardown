# BYD (DiLink head units, telematics, owner app API)

Profile last deep-dived: 2026-11-26. Depth: partial (24 searches, 15 page reads, commit history of 9 repos, 12 BYD notices in github/dmca).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Dolphin 25/26 DiLink 3: Qualcomm QCM6125, Android 10, kernel 4.14. Entry-level DiLink 4.0: Snapdragon 439, Android 9. Seal telematics unit: S32K144 MCU for CAN, Qualcomm MDM9628 modem module, Micron NAND MCP. | wheregoes/byd-dolphin-hacking, dilink-auto-android docs/setup.md, Quarkslab 2026-04-09 |
| Firmware and updates | Frequent OTAs; the generations are DiLink 3, 4, 5.0/5.1 and DiLink 100. Firmware from after mid-2024 removed the standard developer tools. BYD Australia plans an OTA that removes on-screen ADB enabling (Shark 6 first). | carexpert 2026-10-01, ahmada3mar/BYD README |
| Access and sideloading | DiLink 3 USB sideloading uses a country-coded folder. Apps are restricted by country (whitelists in Kazakhstan and India; online checks in Europe, Japan and Australia). Bootloader shipped unlocked on the tested Dolphin. | wheregoes/byd-dolphin-hacking |
| CAN and vehicle services | BYDAUTO Android services let apps read and control body functions; CAN injection without root on the Dolphin. Fortify Labs needed a CAN tap to work the Shark 6's lights. | wheregoes repos, carexpert |
| Cloud API | App API with white-box-encrypted envelope, signed requests and EMQ MQTT push. Clients: pyBYD, hass-byd-vehicle, ioBroker.byd. | github/dmca 2026-05-22, jkaberg/pyBYD |
| Head-unit apps | OverDrive (sentry), DiPlay (CarPlay), DiLink-Auto (mirroring), BYD Multi Patcher, byd-apps. | repos |
| Security research | Quarkslab Seal TCU chip-off (Apr 2026); Fortify Labs/ABC Shark 6 (Sep 2026); CVE-2024-46442, CVE-2024-54728, CVE-2025-7020, CVE-2025-61081. No BYD target at Pwn2Own Automotive 2026. | Quarkslab, carexpert, asrg.io, dbugs.ptsecurity.com |
| Maker stance | Hostile to app-API work: DMCA notices against BYD-re (May 2026) and against decompiled-app repos (Sep–Oct 2026). Says it does not condone sideloading. Answered the Shark 6 hack with an ADB lockdown. | github/dmca, topauto.co.za, carexpert |
| AI evidence (commit co-author lines) | dilink-auto-android 383/759, DiPlay 339/1868, wheregoes/byd-dolphin-hacking 56/174, byd-apps 22/46, OverDrive 71/2329, pyBYD 16/216, hass-byd-vehicle 16/291, Multi Patcher 0/29, Niek/pyBYD 0/25. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | HA forum threads (Atto 3 SoC, BYD → HA via MQTT), ioBroker forum topic 83862, OverDrive Discord, pyBYD issue #20 (API mapping). | |

## Open questions

- Did Niek counter-notice or re-host BYD-re?
- Who reported the four DiLink and Atto 3 CVEs, and were they fixed?
- Has the ADB-removal OTA shipped beyond the Shark 6? It would break most head-unit tools.
- Will BYD go after pyBYD or hass-byd-vehicle next?
- Head-unit rooting on DiLink 5 and DiLink 100 is barely documented.

## Watchlist (check every deep dive)

- github.com/github/dmca: `git ls-tree` filenames matching `byd`
- github.com/jkaberg/pyBYD and hass-byd-vehicle (releases, issue #20)
- github.com/wheregoes/byd-dolphin-hacking (firmware compatibility notes)
- github.com/yash-srivastava/Overdrive-release and shihabal3amri/DiPlay (DiLink 5/100 support)
- BYD OTA release notes and Australian press on the Shark 6 fix
