# Home appliances (washers, dryers, dishwashers, ovens, fridges, heat pumps)

Profile last deep-dived: 2026-11-26. Depth: partial (24 searches, 24 page reads, commit history of 19 repos; broad multi-brand cluster, Whirlpool and laundry payment thin).

| Field | What we know | Sources |
|---|---|---|
| Hardware | BSH: D-Bus-2, a three-wire bus (GND, VBUS 9/13.5/5 V, 5 V TTL DATA) at 9600 8N1 with CRC16-XMODEM. It links the control board, panel, motor and unbalance sensor, and you reach it at the RAST connectors. Miele: infrared diagnostic interface behind the "PC" LED on most models since 1996. GE: GEA2/GEA3 on an RJ-45 service port. Samsung: UART between the main board and the Wi-Fi module (CWAP210M, CWAM210S). Heat pumps: Daikin X10A, Mitsubishi CN105, Vaillant eBUS (2400 baud). | github.com/hn/bsh-home-appliances, github.com/medusalix/FreeMDU, firstbuild.com, HA forum 1016898, 1031181 |
| Firmware and updates | 39C3 covered decompiling and modifying control firmware and bypassing readout protection, but no public firmware write-up was found. The BSH unbalance sensor (PIC18F24J10) has code protection on. | fahrplan 39C3, hn README |
| Cloud protocols | Home Connect: one-time account login fetches per-appliance keys and profiles. After that the LAN carries TLS-PSK or AES-CBC/HMAC websockets (hcpy). The CAPTCHA login needs a manual code copy. Miele@home: AES key provisioned locally (MieleRESTServer) or group key fetched once (Miele@LAN). LG ThinQ: cloud emulation (rethink). Samsung: CoAP over DTLS on Tizen RT 3.x, roughly 2022 on (LocalThings). Haier hOn, Electrolux OCP: cloud only. | hcpy2-0/hcpy, HA forum 840093, 1011335, anszom/rethink, mbillow/localthings |
| RE tools | hn/bsh-home-appliances (ESPHome bshdbus, logger, browser analyzer), bruestel/bsh-dbus-adapter, bruestel/HomeCap (Android app-traffic decryptor), bruestel/homeconnect-profile-downloader, FreeMDU (Rust crate, TUI, ESP32 firmware), rethink (packet tools, simulator, MCP server). | repos |
| Local integrations | BSH: hcpy, chris-mc1/homeconnect_local_hass, Asmir1975 UI fork, openHAB Home Connect Direct (5.2.0 M6). Miele: FreeMDU, MieleRESTServer, Miele@LAN. GE: mguaylam/esphome-gea. LG: rethink, local_smarthinq1. Samsung: LocalThings, arturzx ESP32 module swap (no repo yet). Heat pumps: esphome-altherma, ESPAltherma, esphome-ecodan-hp, arotherm-genia-ebusd plus ebusd. | |
| Maker stance | Mixed. GE/FirstBuild embraced it, with a $39.99 adapter and open GEA libraries (sold out in 2026). Haier Europe sent a takedown in Jan 2024, then offered dialogue. Bosch locks some dishwasher modes behind the app (Geerling, Mar 2025). Miele is retiring its old cloud API authorization in 2026, and the new OAuth path was reported broken in Sep 2026. No BSH or Miele reply to 39C3 found. | hackaday 2024-01-22, jeffgeerling.com 2025, openHAB 170268 |
| Shared machines | CSC ServiceWorks (May 2024): the server trusted the app, giving free cycles and fake credit, and the bug was unpatched at disclosure. No 2025–26 equivalent found. | techcrunch 2024-05-17 |
| AI evidence (commit co-author lines) | rethink 41/330 (plus MCP server), bsh-dbus-adapter 2/30 (plus the author's statement), hn 2/199, MieleRESTServer 2/193, ha-miele-at-lan 1/196, esphome-gea 1/101. Zero: hcpy 0/417, homeconnect_local_hass 0/885, UI fork 0/1215, FreeMDU 0/86, localthings 0/1233, esphome-ecodan-hp 0/1437, esphome-altherma 0/139. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | HA forum threads 672141 (D-Bus), 971117 (FreeMDU builds), 1025321/1028348 (Home Connect Local), 1007418 (GEA), 1011335 (Miele@LAN), 923129 (hOn). openHAB 160857 (HC Direct), 170271 (D-Bus MQTT). simon42 (German). | |
| Spread | The D-Bus approach is moving from washers to dryers, dishwashers and hoods. Users are building their own FreeMDU optical heads on ESP32-C3 (SFH7250 sensor) for unsupported Miele software IDs. | HA forum 971117 |

## Open questions

- Did BSH or Miele respond to the 39C3 talk or to the local integrations?
- Why did Home Connect appliances in "Websocket Secure" mode drop off local bindings in July 2026? Is it a firmware change?
- Where is the arturzx Samsung ESPHome repo?
- Is there any 2025–26 laundry-payment or shared-machine hack (CSC follow-up, campus card readers)?
- Whirlpool/Maytag: is there any local reverse-engineering work?
- Haier hOn: which fork is the community standard now, and has Haier changed the API since 2024?

## Watchlist (check every deep dive)

- github.com/hn/bsh-home-appliances (commits, contrib configs)
- github.com/medusalix/FreeMDU (newly supported software IDs, first release)
- github.com/bruestel (bsh-dbus-adapter, HomeCap, profile downloader)
- github.com/anszom/rethink and github.com/mbillow/localthings (device lists)
- HA forum threads 1016898 (Samsung ESP32) and 923129 (hOn forks)
- openHAB thread 160857 (Home Connect Direct) and 170268 (Miele API auth)
- firstbuild.com/inventions/home-assistant-adapter (stock)
