# Nintendo Switch 2

Profile last deep-dived: 2026-11-26. Depth: deep (24 searches, 30 page reads, commit history of 6 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | NVIDIA custom SoC. NVIDIA's security talk listed glitch protection, memory protection, fused keys, a separation kernel and pointer masking. No public modchip, glitch or boot-chain attack. SciresM (Atmosphère) said in May 2025 he did not expect software hacks or Atmosphère on Switch 2. | jpeisach.github.io 2025-06-07, thenerdstash (SciresM) |
| Firmware and updates | Horizon OS, versions 19.0.0 to 23.5.0 documented on SwitchBrew. 23.0.1 was the last version exploitable by ns2jb. 23.5.0 (2026-11-10) patched the OS bug, per OatmealDome. A follow-up "supernag" blocks SmileBASIC 4 and Civ VII on 23.0.1 until the console updates. Production keys reportedly unchanged in 23.5.0. | switchbrew.org, notebookcheck 1446823, mynintendonews 2026-11-10, wccftech 2026-11-12 |
| Entry points | David Buchanan's ROP demo (Jun 2025, userland, no practical use). An earlier save exploit that needed a Nintendo Online save transfer. Gezine's offline universal userland exploit (Jul 2026). ns2jb via SmileBASIC 4.4.9 (Oct 2026). CivSwitch, an XSS in the Civ VII Switch 1 cartridge v1.0.0 lobby chat (Nov 2026). WebKit port of ns2jb (claimed, unreleased). WebKit itself is hardened by pointer authentication. | tomshardware, notebookcheck 1347373, pepsipu.com, Gezine/CivSwitch |
| Depth of access | Best public result: native code as an ordinary sysmodule via fs, with FullPermission filesystem access. Tethered (a host PC or Mac drives each session). No kernel, no persistence, no keys, no playable dumps. | pepsipu.com write-up, mhzsajan/ns2jb wiki |
| Tools | mac2jb (Mac as USB keyboard), HBLauncher + SDK (Vulkan UI), ftpd-sb, OunceCake (title romFS/exeFS over FTP), Pico HID firmware for CivSwitch, Easy Boy DS/GB/GBA emulators (no source), kaiHEN (claims libnx homebrew rebuilds for Switch 2), GTA V recompilation demo by PLK. | ns2jb docs/ECOSYSTEM.md, noobfeed, techpowerup |
| Maker stance | Hostile. EULA allows "permanently unusable" devices (May 2025). Network bans for MIG Flash (Jun 2025). Unexplained ban wave (Sep 2026). SmileBASIC 4 delisted (Oct 2026). Civ VII cartridges reportedly recalled by 2K (Nov 2026). DMCA notices against posts of extracted material. Courts: $2M US MIG settlement (Sep 2025); Hague ruling against a MIG seller (Sep 2026). No action against exploit authors reported. | pcgamer, notebookcheck 1390924, kotaku, nintendolife 2026-09 |
| AI evidence (commit co-author lines) | mhzsajan/ns2jb 2/32 Claude. HBLauncher 1/14. mac2jb 0/128. CivSwitch 0/23. OunceCake 0/23. ftpd-sb 0/3. pepsipu's write-up says Codex found the SmileBASIC bug, built the ROP chain and found the fs cache technique. | scripts/repo-evidence.mjs, 2026-11-26; pepsipu.com |
| Communities | r/switch2hacks, GBAtemp, SwitchBrew wiki, pepsipu's and Gezine's X accounts, the ns2jb Discord. | |
| Side effects | Mario Kart World online cheating (Nov 2026). Game models and files datamined. | noobfeed, tweaktown 114293 |

## Open questions

- kaiHEN: author, exploit, repo, and whether it runs on 23.5.0. GBAtemp 686525 is unreadable from here.
- Is Gezine's July 2026 offline exploit the same bug as CivSwitch?
- Has the ns2jb WebKit port been released, and does any 23.5.0 escape exist (twistedvoxel headline unread)?
- Why are ravensclawx/AnimalCrossing-HBLauncher and TwilightPrincess-HBLauncher gone?
- Seed so Lullaby demo as a future entry point: rumour only.
- Original GitLab repos (pepsipu/ns2jb, kurumuz/ns2jb) could not be checked from here.

## Watchlist (check every deep dive)

- pepsipu.com/blog and gitlab.com/pepsipu/ns2jb (WebKit port, Switch 1 package)
- github.com/mhzsajan/ns2jb docs/ECOSYSTEM.md (new tools)
- github.com/Gezine (CivSwitch updates, new entry points)
- github.com/ravensclawx (HBLauncher releases, ports)
- switchbrew.org Switch 2 system-version pages (security-fix sections)
- r/switch2hacks and GBAtemp news (kaiHEN, post-23.5.0 exploits, bans)
