# Elektron (Model:Cycles/Samples, Digitakt, Digitone, Octatrack, Monomachine, Machinedrum)

Profile last deep-dived: 2026-11-26. Depth: partial (22 searches, 26 page reads, commit history of 25 repos; no Discord, no direct read of modwerk.app or elektronmods.com).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Octatrack: ColdFire (likely MCF5445x) plus DSP56xxx audio DSP, CF card. Digitakt II: ColdFire MCF54415 plus ADSP-21569 SHARC+. Digitone II also SHARC. Machinedrum/Monomachine: DSP56303 pairs plus 68k. | github.com/mxldyn/octamax, github.com/m-dwyer/digikit, synthanatomy 2026-09-15 |
| Firmware and updates | `.syx` OS files sent via Transfer or DIN MIDI. 8-in-7 SysEx packing; ELE3/ELE2/ELEK containers with aPLib compression; Octatrack `.bin` uses an ELUP XOR wrapper; ELE3 has an HMAC-SHA256 trailer; octamax finds no cryptographic signature on the Octatrack. | mischa85/elektron-firmware-tool, octamax |
| Recovery | Bootloader is never patched. Hold FUNC at power-on, then TRIG 4 (TRIG 3 on Octatrack) for OS upgrade, and resend the stock `.syx`; Octatrack, Models and Analog MKII need 5-pin DIN MIDI, not USB. | elekloader README, Modded Cycles RECOVERY.md |
| Distribution model | Every project ships patches only and builds from the owner's stock OS (hash-checked), in the browser or locally. No Elektron binaries are hosted. | elekloader, octabam, Modded Cycles, Modwerk READMEs |
| RE tools | elektron-firmware-tool (container), octamax (Octatrack map, Ghidra), digikit (Unicorn ColdFire emulator, DT2/DN2), digiemu (DT Mk1 emulator with audio), dn2-cfw sharcvm/brickcheck, octabam ot_emu plus dsp56300 tools. | GitHub READMEs |
| Mods per device | Model:Cycles: Modded Cycles 2.0, Model-TG, elektron-model-tweaks. Octatrack: octamax → Octabam (modules from octatrick, radiohagen, midisc), OT Kyoti, Modwerk. Digitakt Mk1: Digisophie. Digitone II: dn2-cfw. Monomachine: em's firmware. Machinedrum: MCL/MDX (authorized). Loader: elekloader (DT, DN, OT, Models, AR MKII; DT2, DN2, A4 MKII experimental). | |
| Maker stance | Hostile to hosting, not to owning. Elektronauts statement posted 2026-09-16, amended 09-17 to cover legacy machines, reported in the press 09-22/23. Bans files, tools, repos and instructions; discussion allowed; MDX stays authorized, others case by case. Not pleased with MD/MM emulation talk (Bonedo 09-24). No takedowns or legal letters found. Owner: Bonnier Capital since 2026. | elektronauts 255891, cdm.link, musicradar, bonedo |
| AI evidence (commit co-author lines) | digikit 4038/5346, Modwerk 3625/7020 (+20 Codex), Octabam 3065/4928, OT Kyoti 1148/1161, Modded Cycles 253/338, elekloader 252/318, MCL 188/6282, octamax 134/136, dn2-cfw 53/53 (also author statement), digiemu 32/32, Model-TG 12/13, Digisophie 2/39, MnM fw 0/28, firmware-tool 0/6, Gearmulator MD/MM 1/4106. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | elektronmods.com (since Oct 2026), Modwerk forum, elekloader shop, MnM Gang and MachineStore Discords, Elektronauts policy thread 256784 (discussion only). | synthtopia 2026-10-03, gearnews 2026-10-06 |
| Spread | Schwung (Ableton Move) synths ported to Digitakt (Digisophie); Syntakt engines loaded into Cycles; Octatrack DSP56300 tools shared with the Gearmulator emulators. | |

## Open questions

- No awesome-list or single index found; is there one on the Modwerk or elekloader sites?
- What did the 17 Sep amendment change exactly? The thread shows only that legacy machines were addressed.
- Has Elektron answered elekloader's Digitakt II and Digitone II support, or any Model:Cycles mods that load Syntakt engines?
- Discord activity is not covered: ask the editor.
- lalzart/digitakt-ii-firmware-research-public README not read (rate limit).

## Watchlist (check every deep dive)

- github.com/elekloader/elekloader (device table, new mods in the shop)
- github.com/sambanks/octabam and github.com/repeat98/modwerk (new modules; modwerk.app)
- github.com/18nelli18/Modded-Cycles releases (optimised OS)
- github.com/naturarum/dn2-cfw ROADMAP and github.com/m-dwyer/digikit (DT2/DN2 progress)
- elektronauts.com/t/255891 (edits to Elektron's statement) and elektronmods.com
- GitHub DMCA repo for any Elektron notice
