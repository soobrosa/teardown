# CAN bus & vehicle diagnostics

Profile last deep-dived: 2026-11-26. Depth: partial (21 searches, 16 page reads, 19 READMEs, commit history of 23 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Classic CAN (500 kbit/s on most cars) on OBD-II pins 6/14, CAN FD on newer cars (Acura TLX 2025 in openpilot). Interfaces: comma panda (STM32H725, CAN and CAN FD), CANtact, CANable and candleLight boards (STM32F042/F072/G0B1), ESP32 WiCAN, ESP32RET, Muxsan and 2-port CAN bridges. | candleLight_fw README, panda README, blog.comma.ai/011release |
| Firmware and updates | Open adapter firmware: candleLight (gs_usb), canable-fw (slcan, from CANtact), wican-fw (OTA). Car-side reflashing is out of scope here. | repos |
| Recovery | Not applicable to the technique; Leaf CAN-bridge firmware is reflashed with ST-Link or AVRisp. | Nissan-LEAF-Battery-Upgrade README |
| Protocols and docs | DBC files as the shared format; ISO-TP/UDS diagnostics; OBD-II PIDs; SAE J1939 and J1939-22 for trucks; ISO 11783 (ISOBUS) for farm machinery; SecOC on newer Toyotas. | opendbc, python-can-j1939, AgIsoStack++ READMEs |
| RE tools | SavvyCAN, Cabana (now in openpilot/tools), python-can, cantools, can-utils, python-OBD, ELM327-emulator; CSS Electronics' Claude Code skill for signal decoding. | awesome-canbus, csselectronics.com AI page |
| Maker stance | Hostile to open access: FCA/Stellantis SGW since 2018, Nissan CONSULT 4 gateway from MY2020, both opened only through paid AutoAuth; Deere forced open by the FTC settlement (Jul 2026, 10 years). Toyota adopted SecOC. comma.ai is the open counterweight. | RDN 2023-10-09, RDN 2026-10-19, ftc.gov 2026-07 |
| Ecosystem size | opendbc lists 405 known cars (341 upstream, 32 dashcam, 14 community, 15 not compatible). Battery-Emulator 7,425 commits; SavvyCAN ~2,000. | opendbc docs/CARS.md, repo-evidence |
| AI evidence (commit co-author lines) | SavvyCAN 167/1985, AgIsoStack++ 71/982, Battery-Emulator 44/7425, opendbc 14/3118, cantools 5/2185, WiCAN 2/1176, panda 1/3088; CSS skill 0/10 but author-stated Claude-built; python-can, can-utils, candleLight, python-OBD, j1939, Leaf repos 0. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | comma Discord, SavvyCAN GitHub Discussions, mynissanleaf.com, teslaownersonline.com, r/wican, Home Assistant forum, Open-Agriculture Discord. | READMEs |
| Spread | CAN-injection theft wave on pre-2022 RAV4s reached Spain (Sep 2026). Law: EU 2026/699 in force 23 Jun 2026; Massachusetts appeal paused Feb 2026; Colorado farm law 2023. | euroweeklynews 2026-09-12, noerr.com, RDN 2026-02-10, coloradosun 2026-07-15 |

## Open questions

- Any 2025–26 Tindell or Canis write-up on new CAN-injection devices? Not found.
- How has Colorado's HB23-1011 been enforced since 2024?
- Does UNECE R155 compliance get cited by makers as the reason for gateway lockouts in Europe after 2026/699?
- Where are the Chevy Bolt, E-GMP and Lightning owner BMS projects hosted now?
- Massachusetts settlement outcome after Feb 2026.
- Who are the Car Hacking Village 2025 CTF winners, and was any CAN work shown?

## Watchlist (check every deep dive)

- github.com/iDoka/awesome-canbus (diff since last visit)
- blog.comma.ai release posts and opendbc docs/CARS.md (car count)
- github.com/collin80/SavvyCAN QT6WIP branch and dalathegreat/Battery-Emulator releases
- repairerdrivennews.com (secure gateway, AutoAuth, Massachusetts)
- ftc.gov Deere order compliance; Pwn2Own Automotive 2027 results for any CAN entry
