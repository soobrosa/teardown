# M-VAVE FM-1

Profile last deep-dived: 2026-11-26. Depth: deep (7 searches, 4 page reads, commit history of 12 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | JieLi AC791N/WL82 SoC, pi32v2 CPU; Dexed/MSFA-derived 6-op FM engine. A Hacker News comment calling it Blackfin is contradicted by FM-1-RE. | github.com/AL-255/FM-1-RE |
| Firmware and updates | `.fwsc` packages flashed over USB-MIDI from a computer; reversible to official V15/V16. Official "Open" firmware is a separate branch with its own versioning. | danzaimusic.com/firmware, matrixsynth 2026-10-20 |
| Recovery | Failed flash can leave the chip in WL80UBOOT boot mode (USB ID 4C4A:8057); FM-1 Transporter (RP2040, three wires) rewrites the flash from a Mac. FM-1-RE warns the update protocol is not a proven recovery path. | Felucca wiki, FM-1-RE |
| Protocols and docs | USB-MIDI update protocol (FM-1-RE docs/io/11-ota-protocol.md); SysEx bank transfer (KingParamount/fm1-factory-presets docs); community MIDI CC guide; official CC map .docx. | awesome-fm-1 |
| RE tools | FM-1-RE (OTA client, Ghidra scripts), kagaimiq ghidra-jieli / jl-uboot-tool / jielie, simonjohansson/fm1-emulator, entitymar/MVAVE-M-UPGRADE-decompiled, czietz/fm1-firmware-patcher. | awesome-fm-1 |
| Maker stance | Embraced. FM1 Open (2026-10-16/20): open firmware, Workbench, SDK. App GPLv3 with SDK linking exception, boot/recovery Apache-2.0, engine `libfm1_engine.a` binary-only for FM-1. Custom skin for Baud Girl. | synthtopia 2026-10-20, zeli.app 50488325, sonicstate 2026-10-29 |
| Ecosystem size | ~30 firmwares in fm1.jesvs.com catalogue; fwradar tracks 80+. Lineage: Felucca → SLOOP → sloopDX → zp12; Felucca → X0X → FoMni → FiMba-1; plus Melodee, Jangada, Hortator, JIANT, GR!MM, FM-FAM, h1, many more. Closed: FM-1+VA (first, free), Groove OS ($29). | fm1.jesvs.com, fwradar.com, awesome-fm-1 |
| AI evidence (commit co-author lines) | JIANT 1059/1448, Hortator 656/689, X0X 212/268, Jangada 191/209, FM-FAM 107/389, GR!MM 104/104, Melodee 6/746, Felucca 0/98, h1 0/152. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | r/MVaveFM1, Elektronauts thread 252170, KVR t=632127, Gearspace, thefirmwarehub.com, awesome-fm-1. | |
| Spread | FM-1 firmwares being ported to the SMK-37 keyboard. | synthtopia tag m-vave-fm-1 |

## Open questions

- What is Fune, Felucca's successor? Not found yet.
- Did Baud Girl publish the promised GPL source for FM-1+VA?
- Discord activity is not covered: ask the editor.
- friendsmakenoise-prog/fm1-pocket-sampler is gone (was listed in awesome-fm-1).

## Watchlist (check every deep dive)

- github.com/cicloid/awesome-fm-1 (diff since last visit)
- fm1.jesvs.com/firmwares and fwradar.com/p/m-vave-fm-1/custom-firmware (new entries)
- github.com/hugelton/Felucca releases and README (Fune)
- github.com/m-vave (new official repos)
- r/MVaveFM1, Elektronauts thread 252170 (latest pages)
