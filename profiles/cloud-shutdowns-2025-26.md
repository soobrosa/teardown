# Cloud shutdowns, 2025–26

Profile last deep-dived: 2026-11-27. Depth: partial (32 searches, 40 page reads, commit history of 29 repos; builds on orphaned-devices.md and the camaudio, ereaders, farmcomm and vacuums rows).

| Field | What we know | Sources |
|---|---|---|
| Scope | Retail hardware that lost features, or stopped working, when a maker turned off a server, an API or a certificate in 2025–26, across every category, plus what owners did next. Background lives in orphaned-devices.md. | |
| Timeline 2025 | Humane Ai Pin servers off 28 Feb (HP asset deal). Chromecast 2nd gen and Audio untrusted 9 Mar when a ten-year device CA expired; fixed by OTA to a 2045 CA by ~13 Mar. Nest Protect and Nest x Yale discontinued (Mar). BMW blocks third-party MyBMW access 29 Sep. Logitech Pop hub and buttons off 15 Oct. Neato cloud cut Oct (years early). Nest Learning Thermostat gen 1/2 unpaired 25 Oct. Eight Sleep adds Bluetooth Backup Mode after an outage (22 Oct). Monarch Tractor collapse begins (Nov). BGH Smart Control off 31 Dec. | writings.agg.im, theregister 2025-03-13, HA alert, hackaday 2025-10-06, support.google.com 16233096, eightsleep.com/blog/backup-mode |
| Timeline 2026 | Belkin Wemo cloud off 31 Jan. iRobot sale to Picea completes (Jan). Monarch shut by April. Bose SoundTouch cloud off 6 May (moved from 18 Feb, API published). Amazon cuts off 2012-and-older Kindles 20 May. VW closes the API used by evcc/Home Assistant (May–Jun). Nest Mini and Nest Audio discontinued (Jun). Chromebook updates capped at mid-2034 (Sep–Oct). Unverified: Motorola/Minim MotoSync+ routers unusable (Jun) and Google Assistant to be switched off on speakers next year (20 Nov). | data.js rows; osnews 146052; 9to5google 2026-06-17 |
| Failure modes | (1) Account server gone: device cannot activate or re-register (Humane, old Kindles after reset). (2) Certificate expiry baked into firmware (Chromecast; Ultra and some Home speakers due 2026–27). (3) App-only control with no local path (Logitech Pop, Wemo, Motorola routers). (4) API closed to third parties while the maker's own app keeps working (BMW, VW, Mazda). (5) Network sunset: 3G already, 4G LTE from about 2030 for a decade of connected cars. (6) Connectivity treated as theft: Porsche VTS in Russia immobilised cars when satellite contact dropped. | thedrive LTE 2026-10-07, autoblog Porsche |
| Revival routes | Replacement firmware over a debug port (POP Revive on TI CC2640; opensleep; No Longer Evil); a local server on the device (free-sleep); exploit-based platforms (PenumbraOS via CVE-2024-31317 and a leaked ADB key); patching a server URL to a community service (WiiNewsPR on WiiLink); maker-published API or local app (Bose SoundTouch); owners moving to the maker's sanctioned stream (BMW CarData over MQTT). | repo READMEs |
| Maker stances | Helpful: Bose (API spec, offline app), Eight Sleep (Backup Mode), Google on Chromecast (fixed quickly, but a bad reset advice first). Minimal: Logitech (15% coupon, US only), Amazon (discount and credit). Closed: BMW and VW (block third parties), Google (Chromebook promise shortened). | hackaday, theregister, osnews |
| Cars as the next wave | Subscriptions kept by BMW; New York bans fees for built-in hardware (signed 23 Nov 2026); FTC's GM order requires consent and data deletion; owners pull modems themselves (RAV4 DCM, Kona Bluelink) at the cost of SOS and OTA updates. | nysenate S9348, ftc.gov 2026-01, arkadiyt.com |
| AI evidence (commit co-author lines) | logitech-pop-revive 3/3 Claude; openauto-pro-community 14/14 Claude; free-sleep 2/278; pinitd 2/162; zero for opensleep 0/59, ninesleep 0/20, WiiNewsPR 0/58, agg23 interposer 0/12 and cve-2024-31317 0/10, bmw-mqtt-bridge 0/70, bmw-cardata-ha 0/239. | scripts/repo-evidence.mjs, 2026-11-27 |
| Trackers | PIRG Electronic Waste Graveyard (2026 edition includes Logitech POP), unixorn/internet-of-trash, FULU bounties. | pirg.org |
| Policy | California SB 898 (five-year support minimum) stalled Aug 2026; FTC staff paper on support disclosure (Nov 2024); New York S9348 for car features; DMCA 1201 2027 cycle petitions. | data.js policy rows |

## Open questions

- Motorola/Minim MotoSync+ outage (June 2026): did the routers recover, and is there a local web UI? Need a readable primary (Mashable is blocked here).
- Google Assistant on Nest speakers: what exactly was announced on 20 Nov 2026, and which older speakers get Gemini for Home? The Verge is blocked here.
- Eight Sleep: is there a bootloader or firmware lock on new Pods that stops free-sleep? Not found in three queries.
- Chromecast Ultra and Google Home certificate expiry, 2026–27: has it happened yet, and was it handled better?
- Omnipod DASH controller GPL complaint (Dec 2025): did Insulet publish source?

## Watchlist (check every deep dive)

- pirg.org Electronic Waste Graveyard (new gravestones)
- github.com/mplnck/logitech-pop-revive (battery data, releases)
- github.com/throwaway31265/free-sleep and github.com/LiamSnow/opensleep (Pod 4/5 support, lock reports)
- Home Assistant alerts (alerts.home-assistant.io) for newly blocked cloud APIs
- github.com/PenumbraOS (pinitd, MABL)
- Google support pages for Chromecast, Nest and Assistant end-of-life notices
- thedrive.com and repairerdrivennews.com for car-connectivity sunsets and subscription fights
