# CAN bus beyond cars (e-bikes, home energy, heat pumps, boats, RVs)

Profile last deep-dived: 2026-11-26. Depth: partial (20 searches, about 14 page reads including READMEs, commit history of 22 repos; endless-sphere.com unreachable).

| Field | What we know | Sources |
|---|---|---|
| Hardware | The usual tap is an ESP32 with built-in TWAI or an MCP2515, or a CANable on Linux SocketCAN. Waveshare ESP32-S3 RS485/CAN boards are the 2026 default (open3e-esp32, ha-stiebel-control, Panbo display). Bosch Smart System's BES3 bus is CAN-FD (500 kbit/s and 2 Mbit/s); Yamaha PW-X runs at 500 kbit/s; RV-C at 250 kbit/s. | hackaday.io 205620, bobmorane83/Giant-CanBus, rubillos/RV-Bridge |
| Firmware and updates | Mostly read-only sniffers. Writers are Battery-Emulator (closes EV contactors and talks to inverters), open3e (experimental UDS writes), ha-stiebel-control (SG Ready control) and VESC (whole open controller; 7.00 shipped 2026-05-15). | repo READMEs, vedderb/bldc CHANGELOG |
| Recovery | n/a as a technique. VanMoof packs expose SWD on the BMS PCB. | Knight1/vanmoof-bms |
| Protocols and docs | NMEA 2000 PGN database (canboat docs); Viessmann E3 data points (open3e, chrkir/hcv `vcalobj.did`); Stiebel Elster tables (Jürg Müller); Pylontech low-voltage CAN as the inverter lingua franca; Bafang CAN frame IDs (source, target, operation). | canboat.github.io, open3e, Battery-Emulator README |
| RE tools | canboat (C and Rust), Battery-Emulator, dbus-serialbattery, open3e, open3e-esp32, hcv, ha-stiebel-control, vanmoof-bms, bes3d (Disroot), signalk-mcp, RV-Bridge. Not linked: Bafang tools that double as limiter unlockers. | can-other-rows.json |
| Maker stance | Mixed. Bosch locks down (Battery Lock, 2025) and opens up (read-only BLE Live Data Interface, May 2026). NMEA keeps its database paid. Viessmann's E3 bus is open enough for passive sniffing. The e-bike industry (ECI, ZIV) is pushing for anti-tamper tech, and EU Regulation 2023/1542 Art. 11 requires cell-replaceable packs from Feb 2027. | bike-magazin 2026-05-01, ebike24, road.cc 2025-07-28, velomotion 2026-10-01 |
| Ecosystem size | Battery-Emulator 7,425 commits since 2023; canboat 2,085 since 2012 (773 in 2026 alone); open3e 955; dbus-serialbattery 1,047. | repo-evidence.mjs |
| AI evidence (commit co-author lines) | canboat 453/2085 (all since 2026-05), ha-stiebel-control 177/291, open3e-esp32 133/156, signalk-mcp 47/57, signalk-ntfy-relay 19/46, Battery-Emulator 44/7425, open3e 36/955, dbus-serialbattery 16/1047, OpenDTU-OnBattery 9/3892, bldc 1/3892, vanmoof-bms 0/112, hcv 0/65. Panbo display: author's own statement (Claude Code, Opus 5). | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | endless-sphere.com (Bafang, Bosch, VESC threads), emtbforums.com, pedelecs.co.uk, Battery-Emulator Discord (via Patreon), diysolarforum.com, Home Assistant community, ioBroker forum (E3onCAN), Signal K, Panbo. | |
| Spread | The method has moved from cars to every CAN-based product a person owns: e-bike packs, EV packs reused as home storage, heat pumps, boats, motorhomes. In 2026 coding agents showed up in the marine and heat-pump tools first. | |

## Open questions

- Is there a real Bosch "parts pairing" dispute in 2025–26 (regulator, lawsuit, press)? Not found; ask the editor for the story they mean.
- Do BES3 entry IDs come from a cryptographic handshake at boot (bes3d author's question)? That would make Bosch's bus the first encrypted one in this cluster.
- What do the blocked endless-sphere threads say (Bosch Classic PowerPack CAN decode; open FOC firmware for Bafang GD32F303 CAN controllers)?
- Shimano STEPS and Specialized: is there any public CAN work, or only BLE?
- EV chargers: is any home charger doing owner-facing CAN, or is this all OCPP and Modbus?

## Watchlist (check every deep dive)

- github.com/canboat/canboat releases (v10.x, AI share of commits)
- github.com/dalathegreat/Battery-Emulator releases and wiki battery/inverter lists
- hackaday.io/project/205620 (BES3 decoder logs) and git.disroot.org/bessieforrest/bes3d
- github.com/open3e/open3e and boonkerz/open3e-esp32; HA thread 1014955 (HCV)
- github.com/bullitt186/ha-stiebel-control
- Bosch eBike Live Data Interface partners; EU Data Act portal; ECI anti-tamper position
- community.home-assistant.io thread 985108 (LibreCoach)
