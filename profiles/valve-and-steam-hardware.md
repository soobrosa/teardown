# Valve and Steam hardware

Profile last deep-dived: 2026-11-27. Depth: partial (6 searches, 10 page reads, commit history of 3 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Steam Deck LCD (2022) and OLED; 2026 Steam Controller plus Puck wireless receiver; Steam Frame headset (Snapdragon 8 Gen 3, 16 GB LPDDR5X, 256 GB); Steam Machine (x86 living-room PC). | iFixit via PC Gamer 2026-09-24; GamingOnLinux 2026-05 |
| Firmware and updates | SteamOS on Deck, Machine and Frame; controller firmware updates go out through the Steam client. Steam Frame SteamOS builds add Developer Mode and host pairing. | PCGuide 2026-09-18 |
| Recovery | Owner-repairable by design: 18 official Steam Machine guides on iFixit (very easy to moderate); Steam Frame battery out with a few screws and one connector. Steam Deck LCD battery briefly "sunset" at iFixit in July 2026, then restocked at a higher price. | Notebookcheck 2026-09-17, 2026-07-16 |
| Protocols and docs | Steam Controller/Puck radio protocol documented by OpenPuck (third party). Linux 7.3 hid-steam supports the 2026 controller (Vicki Pfau). Steam Deck LCD panel is a BOE TV070WXM; Scandent wrote a Linux driver. | safijari/openpuck, Phoronix 2026-08-24, ScandentLLC/tv070wxm-hat |
| RE tools | OpenPuck (nRF52840 Puck emulator, Xbox/Switch/PS modes), FrameDrop (Steam Frame sideloader, closed), tv070wxm-hat (Deck LCD on Pi). | Hackaday 2026-07-13, PCGuide, Jeff Geerling 2026-08-20 |
| Maker stance | Embraced. CAD for the Steam Controller and Puck shells (STP, STL, keep-out drawings) on gitlab.steamos.cloud under Creative Commons (6 May 2026); Lepton Android container published on GitLab (GPL-3.0 image, MIT tool) but "not designed for general Android use"; Developer Mode on Steam Frame; official iFixit guides. Parts supply for old models is the weak point. | GamingOnLinux, Mixed 2026-09-20, Notebookcheck |
| Ecosystem size | Small device-hacking scene compared with Nintendo/Sony because nothing is locked: projects are reuse (Bento, Deck LCD on Pi), accessories (CAD-based shells), and compatibility (OpenPuck, kernel driver, FrameDrop). | rows in data.js consoles/Valve |
| AI evidence (commit co-author lines) | safijari/openpuck 17/172; lunchbox-computer/bento 0/9; ScandentLLC/tv070wxm-hat 0/3. | scripts/repo-evidence.mjs, 2026-11-27 |
| Communities | r/SteamDeck, r/SteamController, GamingOnLinux, Phoronix, iFixit, gitlab.steamos.cloud. | |
| Spread | SteamOS on third-party handhelds; Lepton brings Android games to Linux via Steam. | Mixed 2026-09-20 |

## Open questions

- Which Creative Commons variant covers the Steam Controller CAD? GamingOnLinux does not say; the GitLab repo was not readable here.
- Steam Frame: is Developer Mode a full root, or app sideloading only? No bootloader or root reports found yet.
- Steam Deck LCD battery: price and supply after the July 2026 restock (reports of $180 seen only in headlines).
- Is there a public FrameDrop source repo? Only framedropvr.com is linked.
- Steam Machine RAM: soldered or socketed? The guides list a RAM guide; TechRadar headlines hint at trouble.

## Watchlist (check every deep dive)

- gitlab.steamos.cloud/SteamHardware (new CAD drops) and gitlab.steamos.cloud/frame-public/lepton (tags)
- github.com/safijari/openpuck (commits, releases)
- Phoronix "hid-steam" and "SteamOS" tags (kernel support, Frame)
- iFixit Valve parts pages (Steam Deck LCD battery, Steam Machine parts)
- GamingOnLinux Valve hardware news; r/SteamFrame for root/bootloader reports
