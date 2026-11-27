# iPod and portable players

Profile last deep-dived: 2026-11-27. Depth: partial (8 searches, 14 page reads, commit history of 13 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | iPod nano 3G/4G/Classic: Samsung S5L8702 family; nano 5G: S5L8720; nano 6G/7G separate chain. Cheap players: Smartlink SL6801 (YP3, dual Cortex-M4, 512 KiB SRAM), Rockchip RKnano D (Snowsky Echo Mini), Innioasis Y1 (Android-based). MiniDisc: Sony CXD2687 in the MZ-RH1. Walkman NW-A50/ZX300/WM1: Linux-based. | viktorkrapivin.com, tuckerosman.com, jayd.ml, im.not.ci, sir68k.re, unknown321/wampy |
| Firmware and updates | iPod: Apple RetailOS, signed resources; exploits are Pwnage 2.0 (nano 3G), wInd3x DFU (nano 5G, setup), PRVD FirmwareStatus flag plus CVE-2010-1797 font bug (nano 5G untethered). YP3: FreeRTOS bootloader, ROM download mode. Echo Mini: no signature check on flash. MZ-RH1: no official flashing; CFW via a WebUSB flasher. | same |
| Recovery | MZ-RH1 boot ROM mode by grounding two GPIOs, plus JTAG. YP3 ROM download mode (smartlink_flash). iPod: emCORE and DFU. | sir68k.re, ilyakurdyukov/smartlink_flash, freemyipod |
| Protocols and docs | NetMD over USB (netmd-js, linux-minidisc); factory-mode commands (netmd-exploits); S5L8702 flash sequencer (FMISS) docs; nano 3G/4G FMSS docs. | asivery/webminidisc, lemonjesus/S5L8702-FMISS-Tools, vikrapivin/n3g_fmss |
| RE tools | Emulators: daniel5151/clicky (RetailOS, Rockbox, iPodLinux), freemyipod/qemu (nano 5G), lemonjesus/qemu-ipod-nano. ipod-nand-driver-rehost. Ghidra MCP (YP3). Flame Ocean (Echo Mini resources, web tool, no repo). | Hackaday 2026-08-26, tuckerosman.com, jayd.ml |
| Replacement firmware | Rockbox (4.0 in Apr 2025; upstream active Nov 2026); forks: rockbox-y1 (Innioasis Y1, dual boot), auto-rockbox (YP3, TS17, TS47). Wampy (stock/Walkman One add-on). Sir68k MZ-RH1 CFW v1.2. | Rockbox/rockbox, rockbox-y1/rockbox, jaydens-tasty-slop/auto-rockbox, unknown321/wampy, Sir68k/cfw-mz-rh1 |
| Hardware mods | 16GB SLC NAND in nano 3G (with firmware patches); Sprout Pico/Pi RP2350 replacement boards for iPod mini/3G/4G (Crowd Supply). | lemonjesus/iPod-n3g-16gb, certainthings.studio/sprout |
| Preservation | All 54 FairPlay click-wheel games preserved through one master iTunes library (Olsro, Sep 2025). | AppleInsider 2025-09-08 |
| Maker stance | Apple: absent (discontinued). Sony: absent for MiniDisc and older Walkman. Innioasis: the fork says it is not associated. No maker response found. | |
| AI evidence (commit co-author lines) | auto-rockbox 171/172; Rockbox upstream 281/40,361 Claude + 51 Codex; rockbox-y1 238 Claude/23 Codex (mostly upstream history); clicky 3/390; iPod-n3g-16gb 0/3 (author discloses Claude found the ECC patches); Echo Mini (author's post: GLM 4.7, NotebookLM, Claude, Gemini); Wampy 0/441; cfw-mz-rh1 0/11; webminidisc 0/506; netmd-exploits 0/168; nano5g repos 0. | scripts/repo-evidence.mjs, 2026-11-27 |
| Communities | freemyipod Discord (linked from tuckerosman.com), Rockbox forums/IRC, minidisc.wiki, y1-community (GitHub). | |
| Spread | LLM-driven ports are fast: the YP3 author reports TS17 and TS47 ports in about four hours each. | jayd.ml 2026-11-14 |

## Open questions

- Who booted the iPod Classic 6G RetailOS in QEMU (Reddit r/emulation, Sep 2026)? Is it in freemyipod/qemu's s5l8702-dev branch?
- Is Sprout open source, and what does it cost?
- Does Rockbox upstream accept AI-written ports (YP3, TS17), and what is its policy on co-authored commits?
- Hi-MD support in Web MiniDisc Pro: what is the state of the work?
- Is Walkman One still maintained, and is there any root for the Android-based NW-A306/ZX707?

## Watchlist (check every deep dive)

- github.com/Rockbox/rockbox (new targets), rockbox-y1/rockbox, jaydens-tasty-slop/auto-rockbox
- github.com/vikrapivin (nano 5G work), github.com/lemonjesus, github.com/freemyipod
- github.com/daniel5151/clicky (USB/audio)
- sir68k.re (RH1 CFW versions), github.com/asivery/webminidisc
- github.com/unknown321/wampy
- crowdsupply.com/certain-things/sprout-pi-mainboard (campaign status)
