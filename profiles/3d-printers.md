# 3D printers (Bambu Lab and others)

Profile last deep-dived: 2026-11-26. Depth: partial (18 searches, 12 page reads, READMEs of 15 repos, commit history of 20 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Bambu: closed firmware on X1/P1/A1/H2 lines; AMS reads MIFARE Classic spool tags. Creality K1/K2/Hi, Snapmaker U1, Anycubic Kobra (GoKlipper) and Elegoo Centauri Carbon (Allwinner R528 + DSP + MCU) run Klipper-derived firmware on embedded Linux. | elegooofficial/CentauriCarbon, rinkhals-community/Rinkhals |
| Firmware and updates | Bambu authorization firmware (Jan 2025): third-party control via Bambu Connect plus network plugin; opt-in Developer Mode keeps MQTT/FTP/camera open, unsupported. X1 has an official rootable firmware that X1Plus builds on. Elegoo and Anycubic Kobra X verify RSA-signed updates; Creality K2 Plus offers root from the touchscreen, K1C 2025 reportedly not. | blog.bambulab.com 2025-01-20, X1Plus README, forum.creality.com 47218 |
| Recovery | Not researched this pass. | |
| Protocols and docs | Bambu MQTT, FTP(S), video, cloud HTTP and X.509 auth documented in Doridian/OpenBambuAPI; AMS tag format and RSA signing in Bambu-Research-Group/RFID-Tag-Guide; open tag specs OpenSpool (NTAG215/216) and OpenTag3D. | OpenBambuAPI, RFID-Tag-Guide, opentag3d.info |
| RE tools | Bambu: X1Plus, OpenBambuAPI, ha-bambulab, BambuLAN, Bambu-Lab-Cloud-API, OrcaSlicer-bambulab (and FULU mirror), SFC baltobu (reverse-networking, orca-slicer-for-bambu, viscose on f.sfconservancy.org). Creality: Guilouz Helper Script, k2-improvements. Elegoo: OpenCentauri cc-fw-tools, COSMOS. Anycubic: Rinkhals. Snapmaker: SnapmakerU1-Extended-Firmware. | repos in printers3d-rows.json |
| Maker stance | Bambu: locked down; 7 May 2026 post says cloud access is not granted by the AGPL, forced fork takedown, then regretted the legal tone (May 2026) while keeping the plugin closed. Creality: Klipper sources published Dec 2025, incomplete and stale per users. Elegoo: source posted Sep 2025, licence added later, Klipper lineage unaddressed. Snapmaker: GPL forks published Mar 2026, donated a U1 to Jarczak. Prusa: Core One CAD under OCL (no selling machines), firmware GPL. | Bambu blog 2026-05-07, all3dp 2026-05-20, snapmaker.com 2026-03-30, blog.prusa3d.com 2025-12-19 |
| Ecosystem size | 20 directory rows; 36 verified repos. Largest community projects by commits: ha-bambulab 1,565, Rinkhals 753, OpenSpool 565, COSMOS 509, SnapmakerU1-Extended 465. | scripts/repo-evidence.mjs |
| AI evidence (commit co-author lines) | ha-bambulab 101/1565, Rinkhals 24/753, SnapmakerU1-Extended 12/465, bambu-mcp 12/25 (not listed), BambuLAN 3/165, OpenBambuAPI 2/49, COSMOS 1/509, OpenSpool 1/565, OpenTag3D 1/404; X1Plus, OrcaSlicer-bambulab, RFID-Tag-Guide, Creality helper repos, cc-fw-tools 0. No `ai` tags. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | forum.bambulab.com (threads 135400, 137408, 252164, 251626), r/OpenBambu, Rossmann wiki (Bambu pages), Creality forum, OpenCentauri Discord, Snapmaker Discord #u1-printer, Home Assistant community thread 489510. | |
| Spread | The Bambu fight pulled in FULU Foundation, Gamers Nexus, Jeff Geerling, Software Freedom Conservancy and Josef Průša; Klipper-based rivals (Snapmaker) used it for goodwill. | tomshardware 2026-05-14, sfconservancy.org 2026-05-18 |

## Open questions

- What happened with Bambu after May 2026? Notebookcheck shows an update dated 2026-10-05, and 3dnews.ru/1140883 is from 17 Nov 2026. Neither was read.
- Did SFC's standing committee form (due June 2026), and did baltobu reach $250,007 by 17 July? What is the state of the reverse-networking replacement?
- Is Bambu Connect support merged into upstream OrcaSlicer? Does X1Plus still work on authorization-era X1 firmware?
- Has Creality supplied the missing chelper sources, or restored root on the K1C 2025 (petition thread 49289)?
- What licence does elegooofficial/CentauriCarbon carry now? Who runs freethecode.lol?
- What changed in Prusa OCL v1.1, and how did the community critique it (the "Simplified OCL")?
- Jarczak's OrcaStudio and BMCU-C work (A1 firmware locking out BMCU) is not verified.

## Watchlist (check every deep dive)

- f.sfconservancy.org/baltobu (repos, issues) and sfconservancy.org/news
- blog.bambulab.com and forum.bambulab.com thread 252164 (latest pages)
- github.com/jarczakpawel (OrcaSlicer-bambulab, OrcaStudio, BMCU-C-PJARCZAK)
- github.com/X1Plus/X1Plus releases
- github.com/CrealityOfficial (new model repos), github.com/Snapmaker, github.com/elegooofficial
- github.com/OpenCentauri/cosmos and rinkhals-community/Rinkhals releases (Kobra X status)
- github.com/queengooborg/OpenTag3D supporters list, spuder/OpenSpool protocol table
