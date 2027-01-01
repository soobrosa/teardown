# Beds & fitness (Eight Sleep, BedJet, Sleepme/OOLER, Peloton, smart treadmills & bikes)

Profile last deep-dived: 2026-12-30. Depth: deep (5 GitHub searches, 4 web searches, READMEs and metadata of 14 repos, commit history of 11 repos, fork tree of free-sleep).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Eight Sleep Pod 3, 4 and 5 (Linux hub talking to internal serial sensors/heaters/pumps; Pod 5 adds side buttons). BedJet V2 and V3 (ESP/BLE air climate blower). Sleepme Dock Pro / ChiliSleep OOLER / Orion Sleep water pads. Peloton Bike/Bike+ (PL01, RB1VO-2 Android tablets), Echelon, NordicTrack, Bowflex spin bikes, treadmills, ellipticals and rowers. | github.com/Schluggi/lunaris, github.com/natekspencer/ha-bedjet, github.com/cagnulein/qdomyos-zwift, github.com/doudar/Openpelo |
| Firmware and updates | Eight Sleep Pods run a cloud-dependent Linux stack requiring a paid membership; after an Oct 2025 cloud outage Eight Sleep added a Bluetooth Backup Mode. Community replacements include `throwaway31265/free-sleep` (local server on rooted Pods 3–5), its active forks `LTimothy/nightstand` and `jalen-cheng/sevensleep`, `LiamSnow/opensleep` (Rust firmware for Pod 3), and `Schluggi/lunaris` (GPL-3.0 Home Assistant-first firmware for Pod 3/4/5 talking directly to serial hardware). SmartSpin2k runs GPL-2.0 ESP32 firmware with frequent releases (26.12.28). | github.com/Schluggi/lunaris, github.com/LTimothy/nightstand, github.com/doudar/SmartSpin2k |
| Recovery | Eight Sleep Pods require rooting/jailbreaking the Pod's Linux hub (originally derived from `ninesleep`, 2024); `opensleep` warns replacing the stack prevents official app use. BedJet and QZ require no firmware changes on the device (BLE only). OpenPelo installs APKs onto Android fitness consoles over ADB without flashing firmware. | READMEs of free-sleep, opensleep, Openpelo |
| Protocols and docs | BedJet V2 & V3 BLE protocol is undocumented by the maker and was reverse engineered by ESPHome (`esphome.io/components/climate/bedjet`), `natekspencer/ha-bedjet`, `roycamp/bedjet-protocol`, and `blamechris/bedjet-local`; schedules can be written directly to the BedJet so it runs offline without a phone. QZ (`cagnulein/qdomyos-zwift`) implements reverse-engineered BLE protocols for dozens of locked treadmills, bikes and rowers and bridges them to standard Bluetooth FTMS. Sleepme/Chilipad Dock Pro uses a cloud API (`rsampayo/sleepme_thermostat`); `ncbudd/ember-tide` bridges Eight Sleep (via free-sleep), BedJet, Sleepme, OOLER and Orion Sleep into one local scheduler. | github.com/natekspencer/ha-bedjet, github.com/rkanjani/lull, github.com/cagnulein/qdomyos-zwift, github.com/ncbudd/ember-tide |
| RE tools | ADB / Android sideloading (`doudar/Openpelo`), BLE GATT packet capture and ESPHome Bluetooth proxies, Linux SSH/serial access on Eight Sleep Pods. | repo READMEs |
| Maker stance | Eight Sleep gates scheduling and sleep features behind a recurring subscription; in Feb 2025 Truffle Security disclosed an Eight Sleep engineering SSH backdoor. Peloton locks its Android tablet behind an All-Access subscription and periodically updates apps/launcher behaviour. BedJet ships no public protocol docs but has not actively fought local BLE clients. | data.js (orphans/Revived), r/pelotoncycle, READMEs |
| Ecosystem size | Large and active in Dec 2026: `free-sleep` (1,062 stars, 128 forks including `PodSleep/podsleep`, `LTimothy/nightstand`, `jalen-cheng/sevensleep`, `jmew/free-sleep`), `lunaris` (38 stars), `opensleep` (168 stars), `ha-bedjet` (98 stars), `lull`, `bedjet-android`, `ember-tide`, `qdomyos-zwift` (959 stars, 302 forks, 12,676 commits), `Openpelo` (351 stars), `SmartSpin2k` (294 stars). | GitHub API, 2026-12-30 |
| AI evidence (commit co-author lines) | `Schluggi/lunaris` 0/206; `LTimothy/nightstand` 8/1815; `jalen-cheng/sevensleep` 17/609; `nexon3223/eight-plus` 25/37 (Claude); `natekspencer/ha-bedjet` 15/156 (Claude); `rkanjani/lull` 60/91 (Claude); `Willzy12h/bedjet-android` 204/576 (Claude); `ncbudd/ember-tide` 0/324; `cagnulein/qdomyos-zwift` 143/12676; `doudar/Openpelo` 3/295; `doudar/SmartSpin2k` 8/2948. | scripts/repo-evidence.mjs, 2026-12-30 |
| Communities | Free Sleep Discord, Home Assistant community (BedJet, Eight Sleep, Sleepme threads), r/pelotoncycle, r/OnePelotonRealSub, SmartSpin2k Facebook group, QZ GitHub discussions. | web searches, READMEs |
| Spread | Eight Sleep's original SSH/outage story and `free-sleep`/`opensleep` also sit in `orphans/Revived`; six new rows added to `home/Beds & fitness` (clearing it from 0 to 6). | data.js |

## Open questions

- Does Sleepme Dock Pro have a purely local LAN/BLE control path without a sleep.me account? Current integrations (`rsampayo/sleepme_thermostat`) still rely on the cloud API.
- Has Eight Sleep shipped firmware on Pod 4/5 that closes the root path `free-sleep` and `lunaris` rely on?
- Track `PodSleep/podsleep` (most-starred `free-sleep` fork at 11 stars, pushed Dec 2026) and whether it diverges enough to warrant listing.
- Check Peloton Bike+ auto-resistance and newer tablet hardware compatibility in `Openpelo` and `qdomyos-zwift`.

## Watchlist (check every deep dive)

- github.com/throwaway31265/free-sleep (releases, forks, Pod 5 root status)
- github.com/Schluggi/lunaris (Pod 3/4/5 serial firmware support)
- github.com/LTimothy/nightstand and github.com/ncbudd/ember-tide
- github.com/natekspencer/ha-bedjet and github.com/rkanjani/lull
- github.com/cagnulein/qdomyos-zwift and github.com/doudar/Openpelo
