# NAS & storage (Synology, Xpenology, UGREEN, ASUSTOR, QNAP, drive firmware, optical drives)

Profile last deep-dived: 2026-12-30. Depth: deep (8 GitHub searches, 5 web searches, READMEs and releases of 15 repos, commit history of 14 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Synology 2025 Plus line (DS925+, DS1525+ and siblings; HAT3310 rebadged drives). UGREEN DX, DXP and iDX series (2- to 8-bay x86 NAS boxes with I²C front-panel LEDs and IT87 fan controller). ASUSTOR NAS (AS-6xxT, Flashstor) with serial LCD and platform LED/button GPIO. QNAP x86 boxes with IT8528 embedded controller. TerraMaster F4-220 (Intel J33xx). OmniDrive targets Hitachi-LG Blu-ray drives on the MediaTek MT1959 (Asus, LG, Buffalo, Verbatim; BU40N slim, BW-16D1HT desktop). HDD firmware work: WD3200BEVT, Samsung HM020GI, Hitachi HTS545032B9A300, Samsung PM871a. | servethehome, tomshardware, icode4.coffee, github.com/RibShark/OmniDrive, github.com/miskcoo/ugreen_leds_controller, github.com/mafredri/asustor-platform-driver |
| Firmware and updates | Synology DSM 7.3 (Oct 2025) restored third-party SATA HDD and 2.5-inch SSD pool creation on 2025 Plus models, but `007revad/Synology_HDD_db` (`2025_plus_models.md`) confirms two limits remain in DSM 7.3/7.4: no third-party M.2 NVMe caches/volumes, and persistent Storage Manager warnings. `Synology_HDD_db` (v3.7.142, Dec 2026) and `Synology_M2_volume` remove both. Xpenology loaders (`AuxXxilium/arc` v5.0.22, `AuxXxilium/arx` v2.0.22, `AuxXxilium/arc-control`, `RROrg/rr` 26.9.0) run DSM 7.x on standard x86-64 hardware. OmniDrive (`RibShark/OmniDrive`) modifies MT1959 optical firmware and flashes via MakeMKV's `sdftool`. | kb.synology.com, github.com/007revad/Synology_HDD_db, github.com/AuxXxilium/arc, github.com/RibShark/OmniDrive |
| Recovery | Flashing the wrong OmniDrive image onto an MT1959 optical drive likely bricks it. Xpenology loaders boot from USB/DOM with browser-based Config Mode (`arc-control` avoids reboots for most changes). UGREEN, ASUSTOR and QNAP boxes allow installing Debian, Unraid, Proxmox or TrueNAS onto internal boot storage; community drivers restore chassis LEDs, buttons, LCDs and fan curves without touching BIOS. | READMEs of OmniDrive, arc, ugreen_leds_controller |
| Protocols and docs | UGREEN front-panel LEDs speak an undocumented I²C protocol (`miskcoo/ugreen_leds_controller`, plus userspace `i2c-dev` implementations in `ugreen-nas-control` and `pjrobot/ugreen-leds-truenas`); system fans use an IT87 Super I/O chip (`IT-Kuny/UGREEN-DXP-FAN-NAS-Driver`). ASUSTOR exposes LEDs/buttons via platform GPIOs (`mafredri/asustor-platform-driver`) and LCD over serial (`mafredri/lcm`). QNAP fan control runs through the IT8528 EC (`CyPorK/qnap-ec-fan-monitor`). WD HDD firmware uses LZHUF-variant compression, service-area overlays, vendor RAM-read commands and 38-pin MICTOR JTAG (`icode4.coffee`). | repo READMEs, icode4.coffee/?p=1465 |
| RE tools | `i2c-dev` probing, Super I/O IT87/IT8528 register dumps, MakeMKV `sdftool` for MT1959 drives, IDA loader/scripts for WD HDD firmware. | repo READMEs, icode4.coffee |
| Maker stance | Synology reversed its April 2025 third-party HDD ban in DSM 7.3 (Oct 2025) after backlash and reported sales drops, but kept NVMe restrictions and warning banners. UGREEN allows booting third-party OSes (TrueNAS/Unraid/Debian) but leaves chassis LEDs and fan control undocumented. | servethehome, newegg insider, unraid forums |
| Ecosystem size | Large and very active in Dec 2026: `RROrg/rr` (8,901 stars), `007revad/Synology_HDD_db` (6,097 stars), `AuxXxilium/arc` (3,646 stars), `007revad/Synology_M2_volume` (1,463 stars), `RibShark/OmniDrive` (1,350 stars), `miskcoo/ugreen_leds_controller` (686 stars), `mafredri/asustor-platform-driver` (109 stars), `AuxXxilium/arx` (97 stars), `IT-Kuny/UGREEN-DXP-FAN-NAS-Driver` (41 stars), `ugreen-nas-control` (25 stars), `pjrobot/ugreen-leds-truenas` (17 stars). | GitHub API, 2026-12-30 |
| AI evidence (commit co-author lines) | `007revad/Synology_HDD_db` 0/1281; `AuxXxilium/arc` 0/2238; `AuxXxilium/arx` 0/206; `AuxXxilium/arc-control` 0/82; `RROrg/rr` 0/1888; `miskcoo/ugreen_leds_controller` 1/150; `IT-Kuny/UGREEN-DXP-FAN-NAS-Driver` 0/171 (README notes AI cooperation upstreaming it87); `ugreen-nas-control/ugreen-nas-control` 495/839 (Claude); `pjrobot/ugreen-leds-truenas` 30/73 (Claude); `mafredri/asustor-platform-driver` 0/74; `mafredri/lcm` 0/31; `bernmc/flashstor-trueNAS-fancontrol` 2/18; `CyPorK/qnap-ec-fan-monitor` 0/126; `RibShark/OmniDrive` 0/42. | scripts/repo-evidence.mjs, 2026-12-30 |
| Communities | r/synology, Xpenology / Arc Discord & wiki, Unraid forums (UGREEN NAS Control thread), TrueNAS forums, 007revad discussions, ServeTheHome, redump wiki/forum (OmniDrive), hddguru. | web searches, READMEs |
| Spread | Cleared `pcs/NAS & storage` from 1 to 5 rows (Synology_HDD_db + M2_volume, Xpenology Arc/Arx/RR, UGREEN Linux drivers, ASUSTOR/QNAP Linux drivers, OmniDrive). Tesla rows also note TeslaLogger running on Synology. | data.js |

## Open questions

- Did Synology's 2025 NAS sales actually fall? Still no primary earnings or distributor figure found (Newegg Insider repeats the headline without raw figures).
- Part 2 of Ryan Miceli's HDD firmware hacking series (`icode4.coffee`) is not yet published as of Dec 2026; check again for a public repo of his IDA loaders/scripts.
- TerraMaster: `stroyan/led-drv-f4-220` (7 stars, pushed Oct 2026) is small; watch for newer F4-424/F6-424 Linux driver repos.
- Samsung 990 Pro warranty fight (Rossmann, Jun 2026): monitor for any suit or firmware tool.

## Watchlist (check every deep dive)

- github.com/007revad/Synology_HDD_db (releases, `2025_plus_models.md`) and github.com/007revad/Syno_Toolbox
- github.com/AuxXxilium/arc, github.com/AuxXxilium/arx and github.com/RROrg/rr
- github.com/miskcoo/ugreen_leds_controller and github.com/ugreen-nas-control/ugreen-nas-control
- github.com/RibShark/OmniDrive and wiki.redump.info/OmniDrive
- icode4.coffee (HDD firmware part 2)
