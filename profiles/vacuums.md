# Robot vacuums

Profile last deep-dived: 2026-11-26. Depth: deep (24 searches, 27 page reads, commit history of 12 repos).

# Robot vacuums and mops

| Field | What we know | Sources |
|---|---|---|
| Hardware | Mostly Allwinner Linux SoCs, with a separate MCU for motors. iLife A11: Allwinner A33 with TinaLinux and a GD32F103 MCU. Shark RV2320EDUS: UART pins on the mainboard. 3irobotix CRL-200S platform shared by Viomi, Cecotec, Proscenic, Commodore and IKOHS. | valetudo.cloud supported-robots, Hackaday 2025-10-24, tokay0.com |
| Firmware and updates | Vendor OTA through each maker's cloud (Xiaomi/miio, Dreame, Roborock, Aliyun Living Link for 3i, AWS IoT for Shark and V4 Roombas). Ecovacs base stations did not check OTA updates (CVE-2025-30199, fixed Jul 2025). Roborock promises at least two years of security updates per model. | CISA ICSA-25-135-19, Roborock security support policy |
| Recovery | Valetudo asks for backups of `/mnt/private` and `/mnt/misc`. On newer MOVA units a failed Fastboot root can mean pulling the battery, which breaks warranty seals. On secure-boot Dreames you must defeat secure boot before writing the filesystem, or the robot bricks. | valetudo.cloud Dreame install guide, Valetudo 2026.10.0 |
| Protocols and docs | Romo: MQTT with no topic-level ACLs (fixed Feb 2026). Shark: AWS IoT shadows, a regional certificate policy and a command field (fixed 2026-07-20). 3i: Aliyun signing, an Agora WebRTC feed, a protobuf SLAM map and 32 MQTT verbs. V4 Roombas are AWS-IoT only. | Malwarebytes 2026-02, tokay0.com, dev.to/federico_sciuca, HA forum 1017110 |
| RE tools | Dustfab (fab.valetudo.cloud, replacing Dustbuilder, Oct 2026), valetudo-helper-felroot, valetudo-helper-httpbridge, Dreame Breakout PCB, valetudo-crl200s-root, dgiese/dustcloud, Xiaomi-Cloud-Tokens-Extractor, Frida for app hooks. | Valetudo releases, dontvacuum.me |
| Root methods | Dreame/MOVA: reset-button UART (patched in many newer firmwares) or Fastboot/FEL with a helper binary (reworked twice in 2026). Older Roborocks: OTA or Vinda, otherwise FEL or full disassembly. Xiaomi V1: OTA before 2020-03, Vinda after. CRL-200S and Eureka/Midea: ADB over micro USB. | valetudo.cloud rooting-instructions and Dreame guide |
| Supported list (Valetudo) | Xiaomi 7, Dreame 16, MOVA 5, Roborock 9, Viomi 2, Eureka/Midea 6, Cecotec 2, Proscenic 1, Commodore 1, IKOHS 1. Added in 2025–26: Midea/Eureka (2025.11–12), L20 and X30 (2026.02), MOVA V50 Ultra and Z60 Ultra Roller (2026.10). Not supported: iRobot, Ecovacs, Shark, DJI, Eureka J20/E6 Plus, R2253 L20 Ultra. | valetudo.cloud supported-robots, Valetudo releases, Hackaday 2025-11-13 |
| Maker stance | Mostly closing. Dreame added secure boot from given firmware versions and quietly shipped a new L10s Pro Ultra Heat variant (Dec 2025). Ecovacs said "won't fix" in 2024, then fixed three CVEs in 2025. DJI patched Romo within days, paid a $30k bounty and added Local Data Mode on Romo 2 plus a TÜV SÜD pentest. SharkNinja patched only after public disclosure. iLife remotely killed a telemetry-blocking unit. No takedowns found. | Valetudo 2025.12.0, TechCrunch 2024-08-09, dronexl 2026-03-10, dji.com/trust-center/romo, tokay0.com, Hackaday 2025-10-24 |
| Ownership shifts | iRobot went through Chapter 11. Picea took 100% on 2026-01-23, and a new iRobot Safe subsidiary handles US data. Nothing specific was promised about the app or cloud. | media.irobot.com 2026-01-23, Android Authority 2026-02-13 |
| AI evidence (commit co-author lines) | ha_roomba_plus 86/920, local_roborock_server 25/155, python-roborock 14/1437, dreame-vacuum 10/301, DeebotUniverse/client.py 10/1589, roombapy 7/703, roombapy-prime 5/254, Valetudo 0/2620, dustcloud 0/526. Own statements: 3i G10+ (Claude as RE partner), tokay0 (Opus 4.8 at times), Hypfer (Dustfab rewrite "accelerated" by AI). The Romo Claude Code claim is press-reported only. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | Valetudo Telegram and GitHub discussions, Home Assistant community (roomba, roborock threads), dontvacuum.me. | |
| Research | Dennis Giese: DEF CON 32 and HITCON 2024 (Ecovacs), Nullcon Goa 2025, DEF CON 33 workshop on firmware extraction and flash forensics. Regulators: KISA/KCA six-robot test (Sep 2025), with a live camera on the Dreame X50 Ultra. | dontvacuum.me/talks, infocondb, Korea JoongAng Daily 2025-09 |

## Open questions

- Any Giese vacuum talk at 38C3 or 39C3? None found.
- Romo: was the severe flaw that The Verge withheld fixed and published? Is DJI's new researcher programme live?
- Has Shark's reserved CVE been assigned?
- Did Picea change the Roomba app or cloud? Roborock lists its app support window as ending 31 Dec 2026: what does that mean?
- Is there a root route for DJI Romo, Shark, Ecovacs X-series or Roborock Saros?
- Will the 3i G10+ code (private) and any Azdoufal tooling be published?

## Watchlist (check every deep dive)

- github.com/Hypfer/Valetudo releases and valetudo.cloud supported-robots (new or blocked models)
- fab.valetudo.cloud (Dustfab model checks)
- dontvacuum.me/talks (Giese)
- github.com/Python-roborock/local_roborock_server and johnnyh1975/roombapy-prime
- dji.com/trust-center/romo, tokay0.com, CISA ICS advisories for Ecovacs/Dreame
- media.irobot.com (app and cloud changes)
