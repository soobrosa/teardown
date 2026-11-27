# DJ gear (AlphaTheta/Pioneer, Denon DJ/inMusic, rekordbox and Pro DJ Link)

Profile last deep-dived: 2026-11-26. Depth: partial (13 searches, 10 page reads, README/changelog reads and commit history of 18 repos).

| Field | What we know | Sources |
|---|---|---|
| Hardware | CDJ-3000 ships in two variants, Renesas and Rockchip rk3399. Engine OS units span 32-bit ARM (SC5000/SC6000, PRIME 2/4/GO, SC LIVE 2/4, Mixstream) and 64-bit ARM64 (PRIME 4 G2, Rane SYSTEM ONE); older Denon units use RK3288. | cdj3k-mods README, EngineX-OS README, deathcamel58 docs |
| Firmware and updates | cdj3k-mods installs as a .UPD update beside the stock app, firmware 3.13–3.22 only, and falls back to stock if its symbol hooks fail. EngineX ships unified `*-Update.img` packages; first-gen units flash from USB, second-gen need a one-time installer over USB. | github.com/nsaintot/cdj3k-mods, github.com/Cd1s/EngineX-OS |
| Recovery | Engine OS: update mode button combos, U-Boot fastboot, RK3288 maskrom with rkdeveloptool. CDJ-3000: mods removable from the front panel; no community unbrick path found. | deathcamel58.github.io/denon-reverse-engineering |
| Protocols and docs | Pro DJ Link packets and rekordbox export.pdb/ANLZ formats documented by Deep Symmetry (djl-analysis site; Kaitai definitions in crate-digger). Device Library Plus / OneLibrary are encrypted and not yet supported by Beat Link on the XDJ-AZ. | crate-digger and beat-link-trigger changelogs, cdm.link ?p=168769 |
| RE tools | beat-link, beat-link-trigger, dysentery, open-beat-control, crate-digger (Deep Symmetry); rekordcrate (Rust), pyrekordbox (Python), prolink-connect (JS), rex (Mixxx to PDB), kyleawayan Opus Quad analysis; DeathCamel58 Denon docs, RedHate unbricking notes. | rows |
| Security | PRO DJ LINK file server reachable on the local network with a hardcoded auth value; found by Triode (Chris L); AlphaTheta notice 8 Aug 2026; rekordbox 7.2.17 patch; hardware fixes rolling. DJM mixers unaffected. | alphatheta.com notice, cdm.link 2026-08-10 |
| Maker stance | AlphaTheta: no public statement on mods found; Dubspot says none was issued. Its security notice ignores modded firmware. inMusic: Creator Lab and "open" NAMM 2027 products, but coverage names Akai, Moog, Numark etc., not Denon DJ/Rane/Engine OS. | blog.dubspot.com, synthtopia ?p=155892, cdm.link inmusic-opens-up-for-namm |
| Press and critics | Beatport Tech (Mojaxx), "Stop Vibe-Coding Your CDJ Firmware", Oct 2026; Digital DJ Tips explainer (Phil Morse, 6 Oct, updated 6 Nov). Dubspot gives the Beatport episode a different title and venue (DJcityTV, 8 Oct): unresolved. | beatportal.com, digitaldjtips.com |
| AI evidence (commit co-author lines) | TriMixxx 512/623, EngineX-OS 160/2002 (plus CLAUDE.md/AGENTS.md), pyrekordbox 2/1040, beat-link 1/1058, stemd 1/56, cdj3k-mods 0/24, crate-digger 0/316, beat-link-trigger 0/2323, rekordcrate 0/731, prolink-connect 0/432, djc-diy 0/149, denon-reverse-engineering 0/120. | scripts/repo-evidence.mjs, 2026-11-26 |
| Communities | Deep Symmetry Zulip, Engine DJ community forum (SSH on the Prime 4 thread), cdj3k-mods.com, enginexdj.com, Mixxx Zulip. | |
| Rane and mixers | Only Rane SYSTEM ONE (via EngineX). No firmware mods for Rane Seventy/Seventy-Two or DJM mixers found. | |
| Community index | None found for DJ firmware mods (no awesome-list equivalent of awesome-fm-1). | |

## Open questions

- Which project is the unofficial stems firmware for the CDJ-3000X and XDJ-AZ that Digital DJ Tips mentions? Not identified.
- What is the Beatport episode's exact air date and title? The beatportal page gives none, and Dubspot names it differently.
- EngineX adds third-party streaming services (Spotify, Apple Music, NetEase and others) to Engine OS. How it does this, and whether it breaks service terms, was not checked; the row does not describe it.
- Has AlphaTheta said anything about cdj3k-mods, or changed the 3.3x firmware to block it? (The CDJ-3000 3.30 rollout was paused in Nov 2025 over playlist loss, according to Mixmag; not read.)
- Is Triode's write-up or code public? Not found.
- Who modded the SC Live 4 with Mixxx (the video CDM embeds)?

## Watchlist (check every deep dive)

- github.com/nsaintot/cdj3k-mods releases (supported firmware range) and cdj3k-mods.com
- github.com/Cd1s/EngineX-OS releases and enginexdj.com roadmap
- Deep-Symmetry/beat-link and beat-link-trigger CHANGELOG (Device Library Plus, CDJ-3000X)
- alphatheta.com PRO DJ LINK vulnerability response status page
- inMusic NAMM 2027 (22 Jan): any Denon DJ, Rane or Engine OS openness
- mixxx.org blog (bare-metal Mixxx) and usr-ein/TriMixxx
