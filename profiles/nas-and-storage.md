# NAS & storage (Synology, drive firmware, optical drives)

Profile last deep-dived: 2026-11-27. Depth: partial (7 searches, 9 page reads, commit history of 1 repo).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Synology 2025 Plus line: DS925+, DS1525+ and siblings. Synology's own HAT3310 drives are rebadged and top out at 16 TB in the Plus range (20 TB enterprise). OmniDrive targets Blu-ray drives on the MediaTek MT1959 (Asus, LG, Buffalo, Verbatim). HDD firmware work: WD3200BEVT, plus Samsung HM020GI, Hitachi HTS545032B9A300, Samsung PM871a. | servethehome 2025-04-18, tomshardware 2026-05-26, icode4.coffee |
| Firmware and updates | DSM 7.3 (Oct 2025) restored full third-party HDD and 2.5-inch SATA SSD support on 2025 Plus models. M.2 NVMe pools still need listed drives. DSM keeps drive-compatibility databases that auto-update; Synology_HDD_db edits them (DSM 6 to 7.4). | tomshardware 2025-10-08, github.com/007revad/Synology_HDD_db |
| Lock-in history | Apr 2025: non-certified drives on 2025 Plus models lose pool creation, deduplication, lifespan analysis and drive firmware updates. Oct 2025: reversed with DSM 7.3 after backlash. Headlines (Guru3D) link the reversal to falling NAS sales, but the article I read gave no figures. | servethehome, tomshardware |
| Drive internals | WD firmware: LZHUF-variant compression, overlays in the service area, vendor commands that read RAM, and JTAG over a 38-pin MICTOR. The author hot-patched the read handler to delay one sector for an Xbox 360 exploit. IDA loader and scripts are on the author's GitHub; the URL was not in the text I read. | icode4.coffee/?p=1465 |
| Optical | OmniDrive firmware reads Xbox, Xbox 360, GameCube, Wii and Dreamcast discs for dumps through Media Preservation Frontend. A wrong-drive flash likely bricks the drive. Encrypted PlayStation and Xbox One discs stay encrypted. | tomshardware 2026-05-26 |
| Alternatives | UGREEN boxes run TrueNAS or Unraid (nascompares guides, 2024). Xpenology loaders (AuxXxilium/arc, RROrg/rr) run DSM on other hardware; left out of the index. WD My Cloud OS3 end of support dates from 2022. | search only |
| AI evidence (commit co-author lines) | 007revad/Synology_HDD_db 0/1281. | scripts/repo-evidence.mjs, 2026-11-27 |
| Communities | r/synology, 007revad discussions, nascompares, ServeTheHome forums, redump wiki (optical), HDD Guru / hddguru forums (not read). | |
| Related rows elsewhere | Tesla rows mention TeslaLogger running on Synology (cars). | data.js |

## Open questions

- Did Synology's sales actually fall? Find a primary figure: an earnings call or a distributor statement.
- Does DSM 7.3 still warn or nag on third-party drives, and has the M.2 restriction moved since?
- QNAP, TerraMaster and Asustor: any 2025-26 lock-in, root or custom-OS stories? None were searched.
- Who maintains OmniDrive, and is the source public?
- Part 2 of the HDD firmware series: is it out, and where is the author's repo?
- Samsung 990 Pro warranty fight (Rossmann, Jun 2026): it belongs here if it turns into a suit.

## Watchlist (check every deep dive)

- github.com/007revad/Synology_HDD_db (releases, 2025_plus_models.md)
- Synology release notes for DSM 7.3.x / 7.4 (drive compatibility wording)
- icode4.coffee (HDD firmware part 2)
- OmniDrive support list and redump wiki
- servethehome.com NAS tag, tomshardware pc-components/nas
