# Teardown Index journal

Working memory between weekly runs. Read it first, update it last. Keep it under about 300 lines: summarise old run notes instead of letting them pile up.

## Standing instructions from the editor

- **Inclusion rule (27 Nov 2026, overrides everything else):** list only maintained GitHub repos that an owner can apply to their own device: firmware, custom OS, jailbreak/root for own device, apps, drivers, integrations, editors, mods, hardware mod files, repair tools. Maintained = a commit or release in the last 12 months (`repo-health.mjs` status active or maintained). No news-only rows, no blog posts, lawsuits, policy, write-ups, PoCs, datasets, archives or novelty ports. A listing's title links to its repo. News may still inform the column and the journal, never a listing.
- Focus: retail hardware being reverse-engineered by owners, as above.
- The weekly column should connect developments, not list them. Two to four short paragraphs.
- **Thin-sub fill queue (editor, 3 Dec 2026):** spend the weekly deep-dive budget on these subcategories, highest yield first — ~~Beds & fitness~~ (cleared 30 Dec), ~~NAS & storage~~ (cleared 30 Dec), ~~Samsung TVs~~ (cleared 30 Dec), Kobo (KoboCloud, kobopatch-patches), iPhone & iOS (palera1n ecosystem — filter hard, many junk repos), Teenage Engineering (op1-sdk, EP-133 tools), Korg (volca custom firmware, NTS-1 suites), Smart glasses & XR (Brilliant Labs halo-firmware), Roland (JDXI-Editor, JU-06A firmware), Brother (oh-brother), reMarkable (verify the known hacks scene first). One or two rows per sub is enough to clear the "fewer than 3 listings" problem; keep the inclusion rule strict. Candidates in `research/thin-subs-research.md`; full plan in `RESEARCH-THIN-SUBS.md`.
- (Add instructions here when the editor gives them in PR comments or by editing rows.)

## Open leads (check every run, close when resolved)

| Lead | Since | Check / Status |
|---|---|---|
| Gezine's claimed PS5 game dump on firmware 14.22: still unproven as of 12 Dec (`shattered.io`); 14.23 shipped in Nov | 2026-11-24 | news only |
| Switch 2: `ns2jb` ported to *Seedsow Lullaby* (`Malev0/seedsow-fs-kaihen`, added 30 Dec); still no public browser port or exploit past 23.5.0 | 2026-11-24 | "ns2jb browser", "Switch 2 firmware update exploit", gbatemp |
| LG: root method on webOS 10.2.1; Gamers Nexus bugs / LG formal response / FTC; Texas withdrawal report | 2026-11-24 | webosbrew.org/rooting, "LG TV FTC" |
| Robot vacuums: Picea's plans for the Roomba app and cloud (takeover completed Jan/Feb 2026); the withheld DJI Romo flaw | 2026-11-26 | |
| BYD: Shark 6 ADB bug confirmed as "software defect" with OTA incoming (Oct 2026); does ADB removal ship beyond Shark 6? DiLink 5/100 root? | 2026-11-26 | |
| Volkswagen API closure: evcc now polls VW EU Data Act portal (15 min) and VW announced a read-only Vehicle Data REST API closed beta for 2027 (`evcc#36190`); watch beta & write-access pushback | 2026-11-24 | "evcc Volkswagen Data Act", heise |
| Elektron follow-up policy or legal action; Akai MPC Sample Key release/pricing (25-key correction) | 2026-11-24 | cdm.link, synthtopia |
| Native Apple-silicon Switch/Switch 2 ports (`MacNativeGames`, `seedds/nxnative` 18k+ stars): Nintendo takedown risk, new Switch 2 builds | 2026-12-26 | repo releases, "nxnative", "MacNativeGames" |
| Nintendo GitHub DMCA notice (`github/dmca` 2026-11-06) disabled 144 Picofly/SX/HWFLY modchip repos: any non-GitHub mirrors or successors? | 2026-12-26 | "picofly mirror", gbatemp |
| Shelly Cloud breach (17 Dec 2026): password resets and paused firmware updates; any post-mortem or new local-firmware tooling? | 2026-12-30 | news only unless owner repo appears |
| Claude Code & Codex reverse-engineering refusals and bans (404 Media, Nov–Dec 2026): impact on owner RE tooling and open-agent workflows | 2026-12-30 | column / search notes |

## Deep-dive rotation

| Device | Profile | Depth | Last deep dive |
|---|---|---|---|
| Beds & fitness | profiles/beds-and-fitness.md | deep | 2026-12-30 |
| NAS & storage | profiles/nas-and-storage.md | deep | 2026-12-30 |
| M-VAVE FM-1 | profiles/m-vave-fm-1.md | deep | 2026-11-26 |
| Nintendo Switch 2 | profiles/switch2.md | deep | 2026-11-26 |
| Elektron | profiles/elektron.md | deep | 2026-11-26 |
| BYD | profiles/byd.md | deep | 2026-11-26 |
| Robot vacuums | profiles/vacuums.md | deep | 2026-11-26 |
| Home appliances | profiles/home-appliances.md | partial | 2026-11-26 |
| LG webOS TVs | profiles/lg-webos.md | partial | 2026-11-26 |
| PlayStation 5 | none (see note) | stub | 2026-11-26 |
| Tesla | profiles/tesla.md | partial | 2026-11-26 |
| 3D printers | profiles/3d-printers.md | partial | 2026-11-26 |
| DJ gear | profiles/dj-gear.md | partial | 2026-11-26 |
| Medical devices | profiles/medical-devices.md | partial | 2026-11-26 |
| Phones & wearables | profiles/phones-wearables.md | partial | 2026-11-26 |
| Cameras & doorbells | profiles/cameras-doorbells.md | partial | 2026-11-26 |
| Other music gear | profiles/music-gear-other.md | partial | 2026-11-26 |
| Networking | profiles/networking-gear.md | partial | 2026-11-26 |
| Orphaned devices | profiles/orphaned-devices.md | partial | 2026-11-26 |

PlayStation 5: deep research on exploit chains was stopped by AI safety filters twice in the backfill. Keep PS5 at news level (Sony's responses, Linux, emulation, legal) and do not deep-dive its exploits.

## Technique rotation

Cross-cutting methods that sit under many devices and rarely make news on their own. One of the two weekly deep dives goes to the stalest technique every other week (paused while clearing the editor's thin-sub fill queue, or alternate next run).

| Technique | Profile | Last deep dive |
|---|---|---|
| CAN bus (vehicles) | profiles/can-bus-vehicles.md | 2026-11-26 |
| CAN bus (beyond cars) | profiles/can-bus-beyond-cars.md | 2026-11-26 |
| Hardware access (debug ports, flash dumping, glitching) | profiles/technique-hardware-access.md | 2026-11-26 |
| Protocols (BLE/radio, USB, cloud-API interception) | profiles/technique-protocols.md | 2026-11-26 |

## Search notes
- For each device also search `<device> mod`, `<device> QOL`, `free <device> mod`; some mods live on the author's own site, not GitHub or forums (SampQOL OS, 2026-11).
- `gh search repos` ANDs all terms: use brand name alone or brand + one qualifier. Momentum sweeps (`--topic <t> --created ">=<30d ago>" --sort stars`) are very high yield — on 30 Dec they surfaced `seedds/nxnative` (18k+ stars), `mova-local-ha`, `eufy-2k-enhanced`, `lumix-s5-all-in-one`, `open-camera-firmware`, `OpenHDS`, `xdj-1000mk2-plus`, `DP855`, `wavex-uv32`, and `spoofoogle`. Filter out star-farmed crack/malware/LLM-prompt-jailbreak repos.
- Good catalogues: `Lapin/awesome-music-gear-firmware` (272 stars, active Dec 2026), `SubmitGame/awesome-decomp-games`, `AIshihzong/awesome-tv-debloat`, `altstrument.org`, `djgoons.com/firmware`.
- Good outlets: notebookcheck, tweaktown, gbatemp (consoles); synthanatomy, gearnews, synthtopia (music); heise, electrive (EU car data); Home Assistant community forum; `"Claude Code" "reverse engineer"` and `"Codex" "reverse engineered"`.
- Low value: content farms and AI-rewrite sites (e.g. tech-insider.org, pasqualepillitteri.it, pro-gamer.gg); use only for discovery, then cite the original source.

## Not included, on purpose

- Leaked key files, ROM dumps, pirated game stores (Overdrive storefront clones), extracted vendor app constants/AES keys (skipped `NinebotDebug-web` on 30 Dec because it embeds an `APK_CONSTANT` key).
- Speed-limit unlockers (e-bikes/scooters), key-programming/immobiliser/odometer/emissions defeat tools, FSD-unlock repos, insulin-dosing apps.
- Generic "AI diagnosed my washing machine" stories with no reverse engineering.

## Category ideas under consideration

- Consoles now has 20 live listings across its subcategories (PlayStation 5 stays empty by editorial rule; Switch 2 has 8).
- Thin-sub progress (30 Dec): cleared `home/Beds & fitness` (0→6), `pcs/NAS & storage` (1→5), `tvs/Samsung` (1→3), `pcs/Laptops & firmware` (2→3), `appliances/Air & climate` (2→3), `tools/Radio & BLE` (2→3). Next run's thin-sub queue: Kobo, iPhone & iOS, Teenage Engineering, Korg, Smart glasses & XR, Roland, Brother, reMarkable. (7 policy/lifecycle retirements and 1 merge in `RESEARCH-THIN-SUBS.md` still await editor sign-off.)

## Run log (newest first; keep the last 8 runs, summarise older)

### 2026-12-30: Weekly refresh — Beds & fitness + NAS & storage deep dives, Dec momentum sweep
- Added 29 rows (48 new repos, all verified OK and logged in `research/applicability.jsonl`), updated 3 rows (`evcc`/VW EU Data Act, `MacNativeGames`, `Synology_HDD_db`), archived 1 row (2022 TeslaMate dashboard-exposure duplicate). Totals: 327 → 356 rows (355 live, 1 archived), 458 → 506 live repos. All 458 existing repos stayed reachable.
- Deep Dive #1 — **Beds & fitness** (`profiles/beds-and-fitness.md`, new, deep): cleared `home/Beds & fitness` 0 → 6 with Eight Sleep (`Schluggi/lunaris`, `LTimothy/nightstand`, `jalen-cheng/sevensleep`, `nexon3223/eight-plus`), BedJet (`natekspencer/ha-bedjet`, `rkanjani/lull`, `Willzy12h/bedjet-android`), `ncbudd/ember-tide`, `cagnulein/qdomyos-zwift`, and `doudar/Openpelo` + `SmartSpin2k`.
- Deep Dive #2 — **NAS & storage** (`profiles/nas-and-storage.md`, partial → deep): cleared `pcs/NAS & storage` 1 → 5 with Xpenology (`AuxXxilium/arc`, `arx`, `arc-control`, `RROrg/rr`), UGREEN Linux/Unraid/TrueNAS LED & fan drivers (`miskcoo/ugreen_leds_controller`, `IT-Kuny/UGREEN-DXP-FAN-NAS-Driver`, `ugreen-nas-control`, `pjrobot/ugreen-leds-truenas`), ASUSTOR/QNAP drivers (`mafredri/asustor-platform-driver`, `lcm`, `bernmc/flashstor-trueNAS-fancontrol`, `CyPorK/qnap-ec-fan-monitor`), and `RibShark/OmniDrive`. Also updated `Synology_HDD_db` with DSM 7.3 NVMe/warning status and `Synology_M2_volume`.
- Bonus thin-sub + momentum sweep: cleared `tvs/Samsung` 1 → 3 (`chris-ritsen/samsung-tv-root`, `TizenForge/tizenforge`, `tw0m8/tizenlite`), `pcs/Laptops & firmware` 2 → 3 (`b1liboba/DP855`), `appliances/Air & climate` 2 → 3 (`tuct/alpstuga-esphome`), `tools/Radio & BLE` 2 → 3 (`uv32-wavex/wavex-uv32`, `wavex-dm32`), plus major Dec repos (`seedds/nxnative` 18k+ stars, `Malev0/seedsow-fs-kaihen`, `JustAnotherPU/mova-local-ha`, `jameshmcvay/eufy-2k-enhanced`/`eufy-e30-enhanced`, `Lucas-Qh-Lai/lumix-s5-all-in-one` + `iampaulc/open-camera-firmware`, `bskrobek/spoofoogle`, `olegantonyan/discfw`, `spotdgtl/xdj-1000mk2-plus`, `FromAtotheZ/OpenHDS`, `JackMechem/open-stomp-firmware`, `IsentoxP/clearTV`, `DrumSlayers/psa-nac-emulator`, `elvin-li/xiaomihub`, `dariuszchynek/mpc2000_2000xl_mod_pack`).
- Closed 5 open leads: `bosch_headunit_root` (`ea/bosch_headunit_root`, last pushed Aug 2024, unmaintained), music-gear firmware index (`Lapin/awesome-music-gear-firmware`), five music-mod repos (all now listed), HDCP 2.x master keys (confirmed Binary Ninja 10 Dec primary post, news/column only), `printserver.ink` printer DRM (historical blog only). Added leads for Shelly Cloud breach and Claude/Codex RE clampdowns.
- Column written: "Local firmware accelerates as clouds breach and makers push back". `check-repos.mjs` and `test-page.mjs` both pass cleanly.

### 2026-12-26: Editor's link-queue pass (no AI pass)
- Added 1 row: MacNativeGames (consoles/Switch 2; 2,058 of 3,399 commits Claude co-authored). CHECKED bumped to 26 December 2026.
- Not added by the repo-only rule: SubmitGame/awesome-decomp-games (curated list, kept as a catalogue source), HDCP master-key leak, Picofly GitHub block, printserver.ink DRM history — all left as leads.
- No weekly column: not a full weekly run.

### 2026-11-27: Repo-only rule (editor): 827 -> 330 listings
- Editor: "only maintained github repos that one can apply on their device; no novelty blog posts."
- 629 maintained repos reviewed against READMEs; 466 judged applicable. Overrides: PS5 exploit tools, leaked-key repos, PoCs, unmaintained repos and insulin-dosing apps out.
- `scripts/prune.mjs` keeps rows with at least one qualifying repo, points titles at GitHub and records drops in `research/pruned-rows.json`. Weekly column moved to the PR report; test asserts every title links to GitHub.

### 2026-11-27: Gap fill from the HN sweep (two waves, 9 researchers)
- New categories: E-readers & Tablets, Printers, Cameras & Audio, Farm & Commercial; Tools widened. 469 -> 795 rows, 747 repos.
- Blind recall test: 6/8 (75%); both misses were GitHub-only repos, confirming `gh search repos/code` is required in weekly runs. Added 32 new rows including the AI-agent TV debloat wave.

### 2026-11-27: Hacker News sweep (gap discovery)
- 4 parallel sweeps (~460 queries) found 1,075 unique retail-hardware stories since Jan 2025 (668 new), driving the new categories and gap fills above. Report: `research/hn/HN-SWEEP.md`.

### 2026-11-26: Hisense/VIDAA and CleanYourTV (editor tip)
- Added Hisense & VIDAA (6 rows, incl. `carteakey/alvidaa`) and Android & Google TV (`Gathin23/cleanyourtv`, ~59k stars, 1,264/7,293 AI co-authored). Added GitHub momentum sweep to SKILL step 3.

### 2026-11-26: SampQOL OS (editor tip)
- Added `snarebes/SampQOL-OS` (SD autorun MPC Sample mod on firmware 1.3.0.12). Added `<device> mod` / `<device> QOL` to Search notes.

### 2026-11-26: Behringer and Akai backfills
- Added Behringer subcategory (7 rows, 14 repos incl. `OpenMixerProject/OpenX32`, Maillot X32/Wing, Pro-800/GliGli) and expanded Akai (+9 rows, 16 repos incl. `medampire/HAKAI`, `TheKikGen/MPC-LiveXplore`, editors and converters).

### Earlier runs (2026-11-24 to 2026-11-26, summarised)
- Initial build (82 listings, 47 repos, 9 categories), FM-1 deep dive (3 → 20 rows), full backfill across Switch 2, Elektron, BYD, LG, appliances, vacuums and PS5 (99 → 191 rows; strict commit-evidence rule for `ai` tags), CAN bus deep dive (191 → 235 rows), 11-agent gap-filling round adding phones, medical and tools (235 → 439 rows, 20 profiles), and introduction of `scripts/repo-health.mjs` labels.
