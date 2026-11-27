# Cameras & doorbells (Wyze, Eufy, Ring, Tapo, Reolink; Thingino, OpenIPC, go2rtc, Frigate)

Profile last deep-dived: 2026-11-26. Depth: partial (15 searches, 14 page reads, 8 README reads, commit history of 15 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | Wyze and many cheap cameras use Ingenic T20/T31 chips; the Wyze Cam v4 moved to an Ingenic T41 with signed-bootloader secure boot (ATBM6062 Wi-Fi, 16MB flash, three possible sensors). OpenIPC covers HiSilicon, Ingenic, SigmaStar, Novatek, Goke, Anyka, Fullhan, XiongMai and others. Reolink battery cameras speak the proprietary Baichuan protocol on TCP/9000. | thingino discussion #470, OpenIPC README, bairelay README |
| Firmware and updates | Thingino (166 models per Hackaday, Jul 2026) flashes by SD card on some Wyze models and needs serial or a flash programmer on others; it has a stable "ciao" branch and an experimental master branch with mainline U-Boot. wz_mini_hacks (SD-card mod, blocks cloud updates) is no longer actively developed and points to Thingino. | hackaday 2026-07-29, Thingino README, wz_mini_hacks README |
| Protocols and docs | Tapo proprietary stream protocol in go2rtc since v1.2.0, keyed to the cloud password (some newer firmware wants SHA256 instead of MD5). Baichuan documented by Neolink and now bairelay. Wyze TUTK streams are bridged locally by docker-wyze-bridge (needs a Wyze developer API key). Ring and Eufy integrations use the vendors' cloud APIs. | go2rtc internal/tapo README, docker-wyze-bridge README, ring-mqtt README, eufy-sdk README |
| RE tools | Thingino, OpenIPC, wz_mini_hacks, go2rtc, Frigate, idisposable/docker-wyze-bridge (Go rewrite), mega-yfue/eufy-sdk (successor to bropat/eufy-security-client), tsightler/ring-mqtt, dgreif/ring, JurajNyiri/HomeAssistant-Tapo-Control, starkillerOG/reolink_aio, Neolink, mgc8/bairelay, robbins/tp-link-decrypt. | rows |
| Maker stance | Mostly against, partly tolerant. Wyze: T41 secure boot on the v4; says the v4 never had RTSP and RTSP is "being worked on" (Mar 2026). Eufy: NY AG $450k settlement over false encryption claims (Jan 2025); paid users for theft clips, staged ones included, to train AI (Dec 2024–Feb 2025). Ring: police requests back through Axon (Jul 2025); Flock integration cancelled, no video sent (Feb 2026). TP-Link: Tapo C200 bugs patched after a 150-day disclosure (Dec 2025). Reolink: local-capable, but the app steers users to an account and the cloud relay. | rows |
| Security incidents (news) | Wyze Feb 2024 caching-library mix-up (13,000+ users saw strangers' thumbnails). Eufy unauthenticated stream URLs (NY AG). Tapo C200 shared TLS key and CVE-2025-8065/14299/14300. Frigate CVE-2026-25643 (go2rtc exec, CVSS 9.1, fixed in 0.16.4). | tomshardware, ag.ny.gov, evilsocket, osv.dev |
| AI evidence (commit co-author lines) | eufy-sdk 355/1,174; OpenIPC 158/3,885 (plus a contributor CLAUDE.md); Thingino 105/9,399; HA Tapo Control 12/1,385; go2rtc 5/2,336; eufy-security-client 2/1,113; bairelay 2/116 (README credits agentic AI); docker-wyze-bridge (idisposable) 1/802; zero for wz_mini_hacks, dgreif/ring, ring-mqtt, reolink_aio, neolink. evilsocket used Claude Opus and Sonnet 4, Grok, Cline and GhidraMCP (his own statement). ring-mqtt restricted issues to collaborators over AI-written reports. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | Thingino GitHub discussions, OpenIPC Telegram and Open Collective, forums.wyze.com, Home Assistant community (Tapo Control, Reolink threads), ipcamtalk. | |
| Spread | Thingino used for niche jobs such as printer monitoring for Prusa Connect. go2rtc is the common transport under Frigate, wz_mini_hacks and docker-wyze-bridge. | hackaday 2026-07-29 |

## Open questions

- When did Thingino's Wyze Cam v4 (T41) support land, and is a chip swap still needed?
- Frigate 0.17.0's release page shows "27 February" with no year (assumed 2026).
- Ring Search Party, the Super Bowl ad backlash and Familiar Faces face recognition: not yet read from a primary source.
- Do Tapo firmware updates (MD5 to SHA256, C310 1.9.1 breaking ioBroker) amount to a deliberate lock-down?
- CVE-2026-57473 (Reolink?) is unverified.
- Not covered yet: Scrypted, Blue Iris, Arlo, Google Nest, Wyze's Sept 2023 incident, the 2022 Eufy cloud-thumbnail findings.

## Watchlist (check every deep dive)

- github.com/themactep/thingino-firmware releases and discussions (Wyze v4, new models)
- github.com/OpenIPC/firmware (supported SoCs)
- github.com/blakeblackshear/frigate releases and security advisories; github.com/AlexxIT/go2rtc releases
- github.com/mega-yfue/eufy-sdk; github.com/idisposable/docker-wyze-bridge; github.com/mgc8/bairelay
- blog.ring.com (police-access features); forums.wyze.com firmware threads (RTSP for v4)
- TP-Link security advisories for Tapo
