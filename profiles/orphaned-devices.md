# Orphaned & bricked devices

Profile last deep-dived: 2026-11-26. Depth: partial (17 searches, 15 page reads, 6 README clones, commit history of 16 repos).

| Field | What we know | Sources |
|---|---|---|
| Scope | Hardware crippled when its maker shut servers or went bust, and the owners who revived it. Pre-2024 background: Revolv hub (2016), Insteon (2022, rescued by Home Assistant's local integration), Amazon Halo (bricked 1 Aug 2023, with refunds). | aboutamazon.com Halo post |
| 2025–26 shutdowns | Humane Ai Pin (HP buys assets, Feb 2025); Car Thing (Spotify, Dec 2024); Nest Protect discontinued (Mar 2025, updates kept to expiry); Nest Learning Thermostat gen 1/2 unpaired 25 Oct 2025; Neato cloud cut Oct 2025, ~3 years early; Belkin Wemo cloud off 31 Jan 2026; BGH Smart Control 31 Dec 2025; Embodied Moxie (early 2025). | support.google.com 16233096, 9to5google 2025-03-28, heise 11206228, BGR 2312274 |
| Revival patterns | (1) Replacement firmware plus a self-hostable server: No Longer Evil, Nocturne, Mira. (2) Exploit-based developer platform: PenumbraOS via CVE-2024-31317. (3) A cloud stand-in on the LAN: OpenMoxie, OpenJibo. (4) Side-channel hardware: fang's ESP32 on the Neato serial port. (5) Local protocol capture into a Home Assistant integration: BGH, pywemo. (6) Maker open-sources the code: PebbleOS (Google, Jan 2025), OpenMoxie (Embodied, Dec 2024). | repo READMEs |
| Car Thing scene | Amlogic USB-mode flashing (superbird-tool, now superseded by terbium.app and flashthing). Firmwares: Nocturne (V3 stable, V4 beta untethered), Mira (Jul 2026, standalone), DeskThing (desk dashboard with host app). Community: Car Thing Hax Discord, r/DeskThing. | thinglabsoss/superbird-tool README |
| Pebble | Google released the source in Jan 2025. Core Devices opened its apps and Pebble 2 Duo hardware in Nov 2025, with user-hostable app feeds archived daily. Dispute with Rebble over app-store data (17 Nov 2025). | theregister 2025-11-25 |
| Maker stances | Embraced: Embodied (OpenMoxie), Google (PebbleOS), Core Devices. Refused: Vorwerk on the Neato open-source petition (IP, licensing). Hostile: iLife A11 remote kill command. | heise, pirg moxie article, tomshardware |
| Trackers | PIRG Electronic Waste Graveyard (2026 edition, July), unixorn/internet-of-trash, FULU bounties (bounties.fulu.org, Nest gen 1/2 won by No Longer Evil). | pirg.org, github |
| Laws and policy | FTC staff paper, Nov 2024: 21 of 184 products disclosed a support period; Magnuson-Moss and Section 5 theories. California SB 898 (five-year minimum support, end-of-life notices) passed the Senate in May 2026 but was held in an Assembly committee on 13 Aug 2026. EU Ecodesign rules for phones and tablets apply from 20 Jun 2025 (not yet a row). | ftc.gov PDF, calmatters digitaldemocracy |
| AI evidence (commit co-author lines) | coredevices/pebbleos 2557 Claude + 121 Codex of 7154; thinglabsoss/superbird-tool 8/81; DeskThing 1/429; zero for nocturne 0/1330, JiboExperiments 0/1685, PenumbraOS sdk 0/131, mabl 0/190, humane-system-hook 0/97, NoLongerEvil 0/135, fang 0/207, openmoxie 0/79, flashthing 0/62, mira-releases 0/33, hpa4911 0/12. The AirPort paper says Codex did the work, by the authors' own account. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | Home Assistant community forum, r/DeskThing, Car Thing Hax Discord, OpenMoxie subreddit, Hack House Discord (No Longer Evil). | |

## Open questions

- The Jibo revival credited to Tony Allevato (startupfortune.com) is unverified. Is it a separate project from OpenJibo?
- Has Vorwerk acted on the Neato petition since March 2026?
- Futurehome's hub put behind a subscription (2025), and the EU Ecodesign rules: sources found in search, not yet read.
- Are there other state bills besides California SB 898? Is there a federal end-of-life disclosure bill?
- Mojo Vision is excluded: its lens never reached consumers. Confirm with the editor.

## Watchlist (check every deep dive)

- pirg.org Electronic Waste Graveyard (new gravestones)
- github.com/unixorn/internet-of-trash (diff)
- bounties.fulu.org (new bounties and winners)
- github.com/transcendentsoftware-jd/JiboExperiments (move from preview to robot deployment)
- github.com/PenumbraOS (MABL releases), github.com/usenocturne/nocturne (V4 release), github.com/mira-thing/mira-releases
- github.com/vacuula/fang (custom-server app for Neato)
- calmatters digitaldemocracy SB 898 status; FTC enforcement on support disclosure
