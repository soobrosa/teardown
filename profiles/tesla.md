# Tesla

Profile last deep-dived: 2026-11-26. Depth: partial (15 searches, 13 page reads, README reads and commit history of 11 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Infotainment (MCU) on an AMD processor in recent cars, open to voltage fault injection with physical access (TU Berlin, Black Hat USA 2023); not fixable without new hardware. Separate Autopilot computer keeps crash snapshots that can be imaged forensically. No OBD-II port. | techcrunch 2023-08-03, pcgamer 2025-09-02, 404media 2023-09-05 |
| Owner data and APIs | Unofficial Owner API still used by individuals (TeslaMate default). Official Fleet API: signed commands mandatory Jan 2024, legacy endpoints shut from Apr 2024, pay-per-use from 1 Jan 2025 with $10 personal credit, auth host moved Jul–Aug 2025, Fleet Telemetry for streaming, service_history endpoint Nov 2026. | developer.tesla.com announcements, insideevs 2024-12-04, TeslaMate docs |
| Loggers | TeslaMate (Elixir/Postgres/Grafana/MQTT; MyTeslaMate offers a free Fleet API relay); TeslaLogger (.NET, Pi/Docker/Synology, also Lucid). | github teslamate-org/teslamate, bassmaster187/TeslaLogger |
| Local BLE control | Tesla's own vehicle-command SDK (tesla-control, HTTP proxy); yoziru ESPHome Tesla BLE and tesla-ble C++ library (FOSDEM 2025), PedroKTFC fork, ha-tesla-ble for HA's adapter; tesla_ble_mqtt_docker; Teslemetry python-tesla-fleet-api with BLE. Tessie moved users to IP/BLE after API pricing. | FOSDEM 2025 page, READMEs |
| CAN and DBC | Already listed: joshwardell/model3dbc, CANserver. Added: onyx-m2-dbc (Apr 2024 update), forks amund7/model3dbc, gaborwnuk/model3dbc. BogGyver/opendbc (S/X retrofits) quiet since 2022. Battery-Emulator (Tesla packs in home storage) is already in the directory. | onyx-m2-dbc README |
| Security research | Pwn2Own Vancouver 2024: Synacktiv, ECU integer overflow to VEH CAN, $200k. Pwn2Own Automotive 2025: Wall Connector (collision, $12,500). Pwn2Own Automotive 2026: Synacktiv, USB infotainment, $35k. | electrek 2024-03-21, ZDI blogs |
| Repair and parts | Toolbox 3 fell from $3,000 to $700/yr (Nov 2025). Direct-to-owner parts in US from Jan 2025 (not packs, not Cybertruck). Collision repair manuals appear on service.tesla.com (search result only, not read). Indie battery and drive-unit shops (Gruber Motors, Electrified Garage) exist but recent coverage not read. | driveteslacanada 2025-11-03, notebookcheck 2025-01-06 |
| Maker stance | Mixed. Opens official API and BLE SDK but meters it; cuts Toolbox price; fights state repair laws; remotely strips FSD from cars with CAN unlock boxes and threatens warranty refusal (Apr 2026). | electrek 2026-04-09, 404media |
| AI evidence (commit co-author lines) | TeslaMate 111/3428, vehicle-command 15/169, python-tesla-fleet-api 21/614, yoziru/tesla-ble 5/291, TeslaLogger 1/6904, yoziru/esphome-tesla-ble 0/403, PedroKTFC fork 0/886, tesla_ble_mqtt_docker 0/471, fleet-telemetry 0/195, onyx-m2-dbc 0/14. None high enough for an `ai` tag. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | Tesla Owners Online diagnostic-port megathread, Tesla Motors Club, TeslaMate GitHub discussions, Home Assistant community, r/TeslaMotors. | |

## Open questions

- Key-card and phone-key BLE research inside 2023–26: the known work (Herfurt, NCC relay) is 2022. Anything newer?
- Salvage policy now: Supercharger and feature bans on salvage cars were 2020–21 news; current state not checked.
- Battery and drive-unit repair: no 2025–26 primary story read (Gruber, Electrified Garage, 057 Technology).
- Did Pwn2Own Automotive 2025 days one and two include Tesla modem or infotainment entries? Only the final-day page was read.
- Owner API shutdown date for individual owners: not yet announced, per TeslaMate docs.
- Synacktiv appears to have published Wall Connector slides (seen as a 2025-06 file in search results); not read.

## Watchlist (check every deep dive)

- developer.tesla.com/docs/fleet-api/announcements (new dated entries)
- github.com/teslamate-org/teslamate CHANGELOG and docs/configuration/api.md (Owner API status)
- github.com/teslamotors (vehicle-command, fleet-telemetry releases)
- github.com/yoziru/esphome-tesla-ble, PedroKTFC fork
- ZDI blog: Pwn2Own Automotive (January) and Berlin/Vancouver Tesla entries
- Electrek and Drive Tesla Canada for repair, parts and FSD-device crackdown news
