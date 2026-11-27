# Smart appliance ads and bricking

Profile last deep-dived: 2026-11-27. Depth: partial (33 searches, about 45 page reads, commit history of 21 repos; Ars Technica, The Verge and Reddit were unreachable).

| Field | What we know | Sources |
|---|---|---|
| Scope | Connected appliances, home gadgets and TVs whose makers add ads, demand accounts or subscriptions, or break or remove features through updates or cloud shutdowns, plus the owner projects that take them local. | homeapp-rows.json |
| Ads on hardware owners bought | Samsung Family Hub fridges: cover-screen ads from a late-Oct/early-Nov 2025 update, off-toggle in Settings > Advertisements. Roku: pre-home-screen video ad test (Mar 2025), then a permanently visible home-screen ad in the May 2026 redesign. | 9to5google, androidcentral 2025-03-18, macrumors 2026-05-27 |
| Bricking and lockouts by update | Samsung Bespoke AI 4-door fridges (Korea, 22 Sep 2026 test update; no cooling). Echelon bikes need a server handshake and a subscription (Jul 2025). Futurehome hubs locked behind a subscription after bankruptcy (Jul 2025). Chamberlain Security+ 3.0 blocks ratgdo-style add-ons (Dec 2025). IKEA DIRIGERA closed its OTBR port (Jul 2025). Sony cut Bravia guide features (May 2026). | fortune, 404media, openhomefoundation, SmartThings community, matteralpha, engadget |
| Accounts and platform lock-in | Vizio OS TVs need a Walmart account (Mar 2026). Fire TV's Vega OS ends ordinary sideloading (from the Fire TV Stick 4K Select; Amazon says all future sticks). UniFi's air sensor works only through UniFi Protect. | privacyguides, digitaltrends, jeffgeerling.com |
| Owner workarounds | Cloud replacement or local API: coway-local, ratgdo, TeddyCloud, hass-dyson (local MQTT), dirigera, Marstek over Modbus, Mitsubishi CN105 ESPHome. Reflash: Xiaomi humidifier on ESPHome; OpenMower and Mowgli. RF/IR replay: Dreo fan, Acova radiators, dumb-TV IR bridge. Ad spoofing: samsung-tv-adspoofer, which relies on the 2026 eMudhra CA weak-key incident. | rows |
| Security findings | APsystems EZ1-M OTA injection (about 100k units). Yarbo shared root password and backdoor tunnel (CVE-2026-7413 per Malwarebytes). Thermomix TM5 downgrade to root. BadBox 2.0 (10M+ uncertified boxes). A Magcubic projector with a preinstalled dropper and residential proxy. Fire TV Cube rooted via a Mali GPU bug. | jakkaru.de, malwarebytes, synacktiv, blog.google, zanestjohn.com, hackread |
| Law and policy | DMCA 1201 keeps the Echelon unlock private (FULU paid a $20k bounty). SFC v. Vizio on GPL source rights (Orange County Superior Court, trial late 2026). FCC Covered List for foreign-made inverters and home robots (28 Jul 2026). | 404media, sfconservancy.org/vizio, covingtonblogs |
| AI evidence (commit co-author lines) | hass-dyson 5/993, esphome-ratgdo 3/946, teddycloud 51/2398, remoteku 1/110, coway-local 0/41, samsung-tv-adspoofer 0/30, r2d2-tv 0/29, OpenMower 0/427. Author statements of AI use: Coway (ChatGPT; Claude refused one step), Acova radiators (Claude), Withings (Codex via OpenCode), Beyblade DiZZi (Claude Code), dumb TV (Claude), projector malware (Claude Code). | scripts/repo-evidence.mjs, 2026-11-27 |
| Communities | Home Assistant community, ESPHome devices, OpenMower Discord (2,000+), revvox forum (Toniebox), XDA (Fire TV), r/EightSleep, FULU bounties. | |
| Related rows elsewhere | Eight Sleep and Logitech POP Revive (orphans/Revived), Harmony IR archive (pcs/Peripherals), BSH, Miele, LG and Samsung appliance local control (appliances), Wemo shutdown (orphans). | data.js, carsorph-rows.json, pcsgaps-rows.json |

## Open questions

- Did an Eight Sleep update in November 2026 lock bootloaders and brick Pods? The only source is a Reddit post we could not read.
- What does the Chamberlain 819LMB AES-key post (kusha.me, Nov 2026) show? The page did not load.
- TCL 50C721 root via CVE-2022-22706 is GitLab-only. Is there a mirror or a write-up?
- Did SFC v. Vizio reach a verdict or settlement in 2026?
- Did Samsung revoke the eMudhra CA on its TVs, which would end AdSpoofer and the Coway certificate trick?
- Are there any 2025–26 Peloton owner hacks, or only the resale fee and subscription stories?

## Watchlist (check every deep dive)

- samsung.com/us/support/answer/ANS10007562 (fridge ad settings) and Samsung Members forum (fridge updates)
- sfconservancy.org/vizio (case docket)
- github.com/ratgdo (Security+ 3.0 support), github.com/scottjg/coway-local, github.com/toniebox-reverse-engineering/teddycloud (Toniebox 2)
- bounties.fulu.org (Echelon, Ring and new appliance bounties)
- aftvnews.com and XDA Fire TV forums (Vega OS sideloading, new roots)
- Home Assistant alerts (alerts.home-assistant.io) for cloud integrations that break: Whirlpool, Dyson, Coway
