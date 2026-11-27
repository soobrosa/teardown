# Printer ink and toner DRM (HP, Brother, Epson, Dymo)

Profile last deep-dived: 2026-11-27. Depth: partial (27 searches, 31 page reads, commit history of 17 repos; Ars Technica unreachable).

| Field | What we know | Sources |
|---|---|---|
| Mechanism | HP Dynamic Security (since 2016) checks the cartridge chip and can be tightened by firmware; HP+ adds a permanent requirement for original ink and an online connection, and cannot be turned off once enabled. Epson says many models are built for Epson cartridges only. Dymo LabelWriter 550/5XL read an RFID tag in each label roll. | castleink.com state-of-home-printing (Oct 2026), pcgamer Jan 2024, hackaday 2022-03-30 |
| Firmware incidents | HP 20250209 (4 Mar 2025) made LaserJet M232–M237 reject genuine toner (error 11), fixed by 18 Mar. HP 2602A/B (29 Jan 2026) blocks cartridges on at least 11 models, including the OfficeJet Pro 7720. Brother (Mar 2025): colour-calibration failures with third-party toner after updates, and older firmware pulled; Brother denies blocking. | theregister 2025/03/11, techspot 111672, tomshardware Mar 2025, theregister 2025/03/06 |
| Scale | 95 of 107 HP inkjets and 22 of 37 Epson inkjets can block cartridges, by makers' own statements; no statement was found for Canon or Brother. The survey comes from a seller of remanufactured ink. | castleink.com |
| Legal and regulatory | Mar 2025: HP class action settled, with no money and no admission; HP keeps disclosing Dynamic Security and keeps updates optional. Jan 2024: a proposed class action seeks an injunction to disable Dynamic Security. EPEAT 2.0 (Dec 2025) bars disabling remanufactured cartridges on certified printers. UK PSTI regulations ban default passwords derived from serial numbers (Eden's reading of the Brother case). LA ordinance on single-use cartridges (Jan 2026, not yet read). | theregister 2025/03/19, pcgamer, techspot, shkspr.mobi 2025/07 |
| Workarounds (news only) | HP: man-in-the-middle flex PCB in remanufactured cartridges. Dymo: #FreeDMO STM32 board, and ProtoART's PrintFree (listed, not shipping; printers built after Jan 2024 need an EEPROM disabled). Epson waste-ink counters: the closed WIC utility, run here on Linux. Rollback: offline and no auto-update (Rossmann). | hackaday 2024-09-28, hackaday 2022-03-30, lectronz printfree, brunetton 2025-12-08 |
| Firmware internals | Brother: T-Kernel (TRON) on ARM; a debug mode on the telnet console (MFC-L8900CDW); MFC-J1010DW dumped over SPI and debugged over SWD. HP OfficeJet 8600: VxWorks, with a password-free UART. Canon imageCLASS: DryOS, attacked through its TTF parser. | inventor7777 2026-10-22, starlabs.sg 2025/11, zetier, neodyme CVE-2025-14237 |
| Security research | Rapid7: 8 CVEs across 748 models (689 Brother); the default-password bug can only be fixed at manufacture. Pwn2Own Ireland 2024–26: Canon TTF bugs twice; Lexmark CX532adwe beaten by several teams each year. | rapid7, haxx.in, ZDI 2025-10-23, scworld 2026 |
| Open alternatives | Open Printer (Open Tools, Paris): Pi Zero W, refillable HP 63/302/803, CC BY-NC-SA 4.0; prototype in Jul 2026, no price. Legacy rescue: OpenPrinting Printer Applications, printervention (browser VM), UoWPrint. | notebookcheck 1344358, tomshardware Jul 2026, openprinting drivers page |
| AI evidence (commit co-author lines) | hass-niimbot 42/334, labelle 10/782, phomemo-tools 4/106, niimbluelib 1/248; niimblue 0/597, brother_ql 0/204, oh-brother 0/68. Statements by the authors themselves: printervention (Claude Code), Brother telnet post (an AI agent and "GPT-6.1 Sol"). | scripts/repo-evidence.mjs, 2026-11-27 |
| Communities | Rossmann's wiki (consumer action), HP Support Community threads, Hacker News, r/printers, OpenPrinting. | |

## Open questions
- Which Brother firmware versions carry the colour-registration behaviour? Neither Brother nor its critics have named one.
- Did HP answer the Int'l ITC's EPEAT 2.0 complaint, and did any HP model lose EPEAT status?
- Does Open Printer's licence, which bars commercial building, sit well with a crowdfunded sale? The campaign has no date yet.
- Status of the LA single-use cartridge ordinance, and any EU moves on cartridge DRM (none found).
- Epson's official ink-pad reset utility: which models, and how many resets? The page could not be fetched.

## Watchlist (check every deep dive)
- HP Support Community: new firmware date codes that block cartridges (after 2602A/B)
- theregister.com and techspot.com printer tags (Ars is blocked here)
- crowdsupply.com/open-tools/open-printer updates
- ZDI blog: Pwn2Own printer category results, and Canon/Lexmark/HP advisories
- support.brother.com/g/s/security (new advisories); Rapid7 sfewer-r7 repos
- github.com/MultiMote/niimblue, vivier/phomemo-tools, labelle-org/labelle (activity and AI co-author counts)
- openprinting.github.io news (CUPS 3.0 release date)
