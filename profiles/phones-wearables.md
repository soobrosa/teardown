# Phones and wearables

Profile last deep-dived: 2026-11-26. Depth: partial (20 searches, 15 page reads, commit history of 8 repos).

| Field | What we know | Sources |
|---|---|---|
| Bootloader policy | Samsung: US models never had OEM unlock; One UI 8 firmware sets androidboot.other.locked=1 on non-US models too (Jul 2025). Xiaomi: unlimited → 3/yr → 1 device/yr (Jan 2025); a region-mismatch refusal (error 20045) since 2024-10-20; HyperOS Mi Community permission step. Pixel: unlockable, but Android 16 AOSP dropped Pixel device trees and driver binaries (Jun 2025). | androidauthority 3581366, 3512790; offici5l.github.io; 9to5google 2025-06-12 |
| Custom ROMs | LineageOS 23.2 (2026-02-08): 148 newly added devices, 22 of them Pixels; six-month cadence following AOSP's move to two releases a year. GrapheneOS: Pixel-only until the Motorola partnership; Signature 27 is the first non-Pixel target (Sep 2026); it reports Pixel 11 MTE roadblocks. /e/OS: not researched. | lineageos.org Changelog-31; androidauthority 3714885 |
| Platform lock-down | Android developer verification: certified devices check app developers with Google from Sep 2026; F-Droid, EFF, FSFE and SFC oppose it. | f-droid.org 2026-02-24 |
| Repair rules | EU ecodesign (from 2025-06-20): parts for 7 years, 5 years of OS updates, a repairability label from A to E, software access for professional repairers. Parts pairing is not banned, and displays were dropped from the lay-replaceable list. Apple: iPad Self Service Repair plus the Genuine Parts Distributor scheme (May 2025), 65 products, Canada as the 34th country. | ec.europa.eu; ifixit 111220; apple newsroom 2025-05 |
| Owner tools (phones) | offici5l/MiUnlockTool (cross-platform Xiaomi unlock client); MiBypassTool exists but is not linked. | github |
| Orphaned wearables | Pebble: Google's source drop (google/pebble), then Core Devices' PebbleOS fork; Rebble still runs the store and web services and has published an app/watchface archive (2025-11-24). Fitbit: Fitbit accounts ended 2026-05-19, unmigrated data deleted 2026-07-15. | coredevices/PebbleOS; rebble.io; 9to5google 2026-01-31 |
| Open firmware | AsteroidOS 2.0 (2026-02-18, about 30 Wear OS-era watches); InfiniTime 1.16.1 for PineTime; PineTime Pro previewed Mar 2026 (not read). | cnx-software; InfiniTimeOrg/InfiniTime |
| Companion apps and BLE | Gadgetbridge 2026.11.0 (about 40 new devices; Huami/Xiaomi keys via huami-token). Colmi R02 rings: tahnok client, atc1441 firmware. WHOOP 4.0 protocol decoded (OpenStrap and others); 5.0 firmware 50.43.x withholds data without a signed token. BreakMi (Mi Band attacks). | gadgetbridge.org; hackaday 2026-07-15; github |
| AI evidence (commit co-author lines) | coredevices/PebbleOS 2557/7154 Claude (+121 Codex); coredevices/mobileapp 211/2704; InfiniTime 0/2402; AsteroidOS/asteroid 0/136; MiUnlockTool 0/520; pebble-dev/mobile-app 0/1013; colmi_r02_client 1/87. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | XDA, xiaomi.eu, GrapheneOS forum (discuss.grapheneos.org), Rebble Discord, forum.repebble.com, Gadgetbridge on Codeberg, Pine64 chat. | |

## Open questions

- Did Samsung confirm or reverse the One UI 8 OEM-unlock removal? Did any region keep the toggle?
- iPhone parts pairing in 2025–26: Oregon's law in effect, Apple's used-parts and Repair Assistant changes, iPhone 18 Pro self-service parts (Oct 2026). No primary source read yet.
- /e/OS and Murena status in 2026; Fairphone policy.
- Will GrapheneOS's Signature 27 support ship, and with a relockable bootloader?
- Has the Android developer-verification "advanced flow" shipped, and how do custom ROMs handle verification?
- Rebble–Core usage agreement: was mediation concluded?

## Watchlist (check every deep dive)

- lineageos.org changelog posts; grapheneos.org/releases and discuss.grapheneos.org
- github.com/coredevices/PebbleOS (commit and co-author counts), rebble.io blog
- gadgetbridge.org/blog releases
- github.com/offici5l/MiUnlockTool changelog (Xiaomi policy changes)
- keepandroidopen.org and f-droid.org news (developer verification)
- github.com/OpenStrap/edge README (WHOOP firmware compatibility; news only)
- EU ecodesign and right-to-repair implementation news; Apple newsroom on Self Service Repair
