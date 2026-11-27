> **Note (27 Nov 2026):** the index now lists only maintained, applicable GitHub repos (see journal). Read gaps below as brands without such a repo; news-only coverage no longer counts.

# Teardown Index: what's missing, what's shallow

As of 26 November 2026, after the gap-filling round: 439 listings, 424 verified repos, 12 categories, 20 profiles. The previous version of this map (235 listings) drove that round; this one is rewritten from the results and the agents' notes.

How to read the depth column:

- **Deep**: a dedicated deep dive that its agent rated deep, with a profile, primary sources and commit evidence.
- **Partial**: a deep dive done, but fields are thin or limited by blocked sites, safety stops or budget. Most agents rated their own work partial, so treat "partial" as researched but not finished.
- **Shallow**: listings exist, but the area has never been researched as a whole.
- **Missing**: nothing in the directory.

## Top 10 gaps now, in priority order

1. **Samsung TVs and other TV platforms**: shallow, 1 listing. LG has 14; Samsung (Tizen), Roku, Google TV and Vizio have almost nothing.
2. **Smart home beyond vacuums and cameras**: shallow, 2 listings. Thermostats, plugs and lights (Tuya local keys, cloudcutter), smart speakers, garage doors, Matter.
3. **Game hardware beyond PS5/Switch 2**: missing. Xbox (only a glitching talk in Tools), Steam Deck, Quest VR, retro handhelds, controllers.
4. **E-readers, drones, toys, Apple devices**: missing. Kindle jailbreaks, DJI drones, connected toys, AirTag/AirPods research.
5. **Cars, other brands**: shallow. Tesla and BYD are covered; VW, Hyundai/Kia, Toyota, Honda, Rivian, Polestar and Chinese brands besides BYD have one or two stories each.
6. **iPhone parts pairing and repair law**: partial. The phones agent found no 2025–26 primary sources (Oregon's law, Apple's used-parts and Repair Assistant changes).
7. **Amp modellers and guitar gear**: shallow, 2 listings under Pedals & amps. Line 6, Neural DSP and Boss were not reached.
8. **Agriculture beyond Deere**: shallow. CNH, Kubota and AGCO repair access; ISOBUS beyond AgIsoStack++.
9. **EV chargers and solar inverters**: missing. They mostly use OCPP and Modbus, so the CAN dives skipped them.
10. **Non-English scenes**: Chinese, Japanese, German and Russian communities are still largely unread.

## Area by area

| Area | Listings | Depth | Main gaps |
|---|---:|---|---|
| M-VAVE FM-1 | 20 | Deep | What Fune (Felucca's successor) is; Discord; Baud Girl's promised GPL source |
| Nintendo Switch 2 | 23 | Deep | kaiHEN unverified; anything past firmware 23.5.0 (gbatemp blocked in the sandbox) |
| Robot vacuums | 20 | Deep | No root for Romo, Shark, Ecovacs X, Saros or iRobot; Picea's Roomba plans; the withheld Romo flaw |
| Elektron | 21 | Partial | No community index; Modwerk, the elekloader shop and elektronmods.com not read; Syntakt and Analog series thin |
| BYD | 14 | Partial | DiLink 5/100 root; whether the ADB lockdown spreads; CVE reporter credits; no press on the DMCA wave |
| CAN bus (vehicles) | 29 | Partial | No primary write-up on 2025–26 CAN-injection thefts; Bolt/E-GMP/Lightning batteries; Colorado enforcement |
| CAN bus (beyond cars) | 8 bikes + 10 appliances + some cars | Partial | Bosch "parts pairing" story unconfirmed; Shimano and Specialized buses; endless-sphere blocked |
| Tesla | 17 | Partial | 2023–26 key and phone-key research; salvage bans and VIN-locked parts; independent battery repair |
| 3D printers | 20 | Partial | Bambu news after May 2026; whether OrcaSlicer merged Bambu Connect upstream; Creality K1C root; Prusa's licence 1.1 |
| DJ gear | 14 | Partial | Pioneer DJM and Rane mods; no community index; which unofficial CDJ-3000X/XDJ-AZ stems firmware; EngineX OS streaming not reviewed |
| Other music gear | 28 | Partial | The ~260-project index is still unnamed; Roland's stance; TR-8S; Moog under inMusic; amp modellers |
| Medical devices | 22 | Partial | ResMed's data stance; Dexcom/Libre encryption changes; Omnipod; prescription hearing-aid fitting software |
| Phones & wearables | 18 | Partial | iPhone parts pairing; /e/OS; Core Devices' new watches; Gadgetbridge's repo on Codeberg |
| Cameras & doorbells | 19 | Partial | Ring's Search Party and face recognition; Eufy's 2022–23 findings from primary sources; Frigate 0.17's date |
| Orphaned devices | 22 | Partial | EU Ecodesign rules; Futurehome's paywall; Insteon/Revolv; no US federal end-of-life bill found |
| Networking | 14 | Partial | Wi-Fi 7 under OpenWrt; OpenWrt Two date; Eero; whether the FCC's 2026 rules affect owners flashing firmware |
| LG webOS TVs | 14 | Partial | webOS 10.2.1 root method; Gamers Nexus bug status; Texas withdrawal report |
| Home appliances | 30 | Partial | Makers' reply to 39C3; no 2025–26 laundry-payment hack; Whirlpool, Electrolux and Haier thin |
| Tools: hardware access | 25 | Partial | Few consumer UART/SPI write-ups read; the lowRISC–NewAE date unconfirmed; Glasgow and JTAGulator descriptions partly from general knowledge |
| Tools: protocols | 22 | Partial | iOS App Attest and pinning; Matter/Thread commissioning; Android HCI snoop logs; Flipper One |
| PlayStation 5 | 16 | Shallow (by policy) | News level only after two safety stops; nothing after GTA VI's launch on 19 Nov |
| Samsung TVs | 1 | Shallow | See top 10 |
| Smart home | 2 | Shallow | See top 10 |
| Cars, older subcategories | 27 | Shallow | Owner hacks (2), telematics (7, 1 repo), data-access fights (5) never got a dive of their own |
| PCs (agents, classics) | 5 | Shallow | Laptop firmware, printers' ink DRM in 2025–26, GPUs, keyboards |
| E-bikes (non-CAN) | 3 | Shallow | Shared-scooter fleets, scooter firmware locks, the speed-unlock legal story |

## Recurring findings across the round

- **AI is now visible in the commit history of most active scenes.** Examples: PebbleOS (about a third of 7,154 commits co-authored with Claude), Schwung (2,315 of 3,326), Open MPC (1,187 of 2,252), canboat (453 since May 2026), TriMixxx (512 of 623) and eufy-sdk (355 of 1,174). Some projects refuse AI contributions outright (Move Anything's licence).
- **Makers split into openers and lockers.** Openers: inMusic/Akai (SDK, plugin switch), M-VAVE (FM1 Open), Polyend and Behringer (firmware source), GE (adapter), Embodied (OpenMoxie), Google (PebbleOS source). Lockers: Bambu (May 2026 legal warning), Samsung (OEM unlock hidden), Xiaomi (one unlock a year), Tesla (FSD removed from modded cars), Wyze (v4 secure boot), BYD (DMCA wave, ADB removal), Vorwerk (refused to open Neato's cloud).
- **Regulators moved in 2026.** Examples: EU 2026/699 on OBD access, the FTC–Deere settlement, the FCC's foreign-router rules, the appeals court upholding the DMCA repair exemption for medical devices, LG's Texas settlement.

## Gaps in the method

- **Discord and closed communities.** Still invisible; only the editor or a human scout can fill them.
- **Blocked sites:** gbatemp.net, endless-sphere.com, GitLab and Codeberg (so OSCAR and Gadgetbridge repos are unlinked), The Verge, securelist and some vendor pages. These should be reachable from the GitHub Actions runner.
- **Safety-limited areas, news level only by design:**
  - PS5 exploits and LG root details;
  - e-bike speed unlocks;
  - key, immobiliser, odometer and emissions tools;
  - activation-lock, FRP and carrier unlocks;
  - paid-feature unlocks (Tesla FSD, WHOOP);
  - medical settings;
  - tools that rely on extracted keys (the Bambu Connect certificate).
- **Editor decisions pending:**
  - EngineX OS's streaming integration;
  - OunceCake (removed);
  - chronomaly-webos (left out);
  - ahmada3mar/BYD (left out);
  - whether tiny AI co-author shares (under ~10%) should count.
- **AI-tag consistency:** in this round, tool repos built for AI clients (MCP servers) got the tag on their stated purpose rather than on commits. Decide whether that should count.
- **Freshness:** 165 listings are dated before 2026 or are ongoing tools ("Ongoing", "Classic", ranges). The weekly run should spot-check them in rotation.
- **Single-source claims:** Valencia thefts, kaiHEN, the lowRISC–NewAE date, the PineTime Pro preview.
