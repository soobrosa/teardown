# Hardware access: debug ports, flash dumping and glitching

Profile last deep-dived: 2026-11-26. Depth: partial (12 searches, 13 page reads, 15 READMEs, commit history of 22 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Debug and bus adapters: OpenOCD-driven probes, Black Magic Probe, Glasgow (FPGA multitool), Bus Pirate 5 (RP2040) and 6 (RP2350, shipping from spring 2025), Tigard (FT2232H), JTAGulator (pin finder). Glitchers: ChipWhisperer-Husky (and HuskyPlus kit), PicoEMP (EMFI), Pico Glitcher, Hextree Faultier. | repo READMEs, forum.buspirate.com/t/1073 |
| Firmware and updates | Most tools are open hardware with open firmware; Bus Pirate firmware 1,636 commits; ChipWhisperer 7.0 reworked analyser and projects. | READMEs |
| Recovery | flashrom reads and rewrites SPI/parallel flash in-system or with clips; eMMC programmers replace whole images (Echo Show 8 to Debian, Jul 2026). flashrom warns against laptops with ECs and says back up first. | flashrom README, hackaday 2026-07-08 |
| Protocols and docs | UART, JTAG, SWD, SPI, I2C, eMMC; firmware formats handled by binwalk v3 (Rust), unblob (78+ formats), OFRAK (repack with checksums), EMBA (Linux firmware scanner). Ghidra 12.0 (Dec 2025) added NDS32/AndeStar v5, reworked RISC-V, fixed Xtensa and 8051; PyGhidra default. | READMEs, ghidradocs.com 12.0 WhatsNew |
| RE tools | See rows: OpenOCD, Glasgow, Bus Pirate, Tigard, JTAGulator, flashrom, binwalk, unblob, EMBA, OFRAK, Ghidra, ChipWhisperer, PicoEMP, findus, Faultier. | repos |
| Maker stance | Mixed. Raspberry Pi ran a public $20k-per-team RP2350 challenge (results Jan 2025), published errata, fixed in a new revision. Espressif AR2026-005 (Jun 2026): ESP32-S3 AES unfixable in shipped chips, newer SoCs have glitch detectors; advises tamper detection, short-lived keys, Secure Boot plus Flash Encryption. Microsoft's Xbox One layered dual signatures, MPU, ECC fetches, fused-off debug and random delays, still glitched (RE//verse 2026). NVIDIA TX2 BootROM flaw unpatchable (39C3). Amazon Echo Show: software paths locked, eMMC under a shield. | raspberrypi.com 2025-01-14, documentation.espressif.com AR2026-005, keysight 2026-05-27, media.ccc.de 39C3 |
| Ecosystem size | OpenOCD 11,719 commits, EMBA 8,093, blackmagic 6,398, ChipWhisperer 5,980, flashrom 4,309, unblob 3,696, pyOCD 3,156, Glasgow 3,151, binwalk 1,759, findus 775. | repo-evidence |
| AI evidence (commit co-author lines) | unblob 10/3,696, OpenOCD 4/11,719, OFRAK 4/488, Bus Pirate firmware 3/1,636; zero in Glasgow, Tigard, JTAGulator, flashrom, binwalk, EMBA, ChipWhisperer (+Husky, Jupyter), PicoEMP, findus, Faultier, blackmagic, pyOCD. No `ai` tags warranted. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | Bus Pirate forum, ChipWhisperer Discord and forum.newae.com, Glasgow docs, Recon / Hardwear.io / CCC training and talks, NewAE SCA101 course. | READMEs, recon.cx |
| Spread | NewAE bought by lowRISC (early 2026), ChipWhisperer folded into the OpenTitan ecosystem. Glitching moving from MCUs to consoles (Xbox One) and SoCs (TX2, eMMC-timed secure boot at Black Hat Asia 2026). | adsadvance.co.uk, i.blackhat.com BHAS26 |

## Open questions

- Exact date of the lowRISC–NewAE announcement: the trade page carries no date (neighbouring stories are 5–8 Jan 2026). Find lowRISC's own post.
- Has RP2350 A4 (or later) stepping fixed E16 and E24? Raspberry Pi's January 2025 post said "likely" in a future stepping; the 39C3 page says mitigations shipped in a new revision.
- Did Raspberry Pi's follow-up side-channel AES challenge produce results?
- JTAGulator and Glasgow 2025–26 hardware revisions not checked (glasgow-embedded.org page gave no text).
- More 2025–26 consumer write-ups with UART/SPI (routers, cameras, CarPlay dongles) found in search but not read.

## Watchlist (check every deep dive)

- media.ccc.de (40C3, Dec 2026) and Hardwear.io / DEF CON 34 / RE//verse talk lists
- espressif.com advisories page (new fault-injection advisories)
- github.com/newaetech and lowRISC (ChipWhisperer roadmap after acquisition)
- github.com/ReFirmLabs/binwalk and onekey-sec/unblob releases
- ghidradocs.com WhatsNew (12.1, May 2026, not yet read)
- forum.buspirate.com (new hardware)
