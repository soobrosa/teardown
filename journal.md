# Teardown Index journal

Claude's working memory between weekly runs. Read it first, update it last. Keep it under about 300 lines: summarise old run notes instead of letting them pile up.

## Standing instructions from the editor

- **Inclusion rule (27 Nov 2026, overrides everything else):** list only maintained GitHub repos that an owner can apply to their own device: firmware, custom OS, jailbreak/root for own device, apps, drivers, integrations, editors, mods, hardware mod files, repair tools. Maintained = a commit or release in the last 12 months (`repo-health.mjs` status active or maintained). No news-only rows, no blog posts, lawsuits, policy, write-ups, PoCs, datasets, archives or novelty ports. A listing's title links to its repo. News may still inform the column and the journal, never a listing.
- Focus: retail hardware being reverse-engineered by owners, as above.
- The weekly column should connect developments, not list them. Two to four short paragraphs.
- **Thin-sub fill queue (editor, 3 Dec 2026):** the weekly run should spend its deep-dive budget on these subcategories, highest yield first — Beds & fitness (Eight Sleep/BedJet local control), NAS & storage (Xpenology: AuxXxilium/arc and friends), Samsung TVs (root/debloat: chris-ritsen/samsung-tv-root, Tizen Lite), Kobo (KoboCloud, kobopatch-patches), iPhone & iOS (palera1n ecosystem — filter hard, many junk repos), Teenage Engineering (op1-sdk, EP-133 tools), Korg (volca custom firmware, NTS-1 suites), Smart glasses & XR (Brilliant Labs halo-firmware), Roland (JDXI-Editor, JU-06A firmware), Brother (oh-brother), reMarkable (verify the known hacks scene first). One or two rows per sub is enough to clear the "fewer than 3 listings" problem; keep the inclusion rule strict. Candidates in `research/thin-subs-research.md`; full plan in `RESEARCH-THIN-SUBS.md`.
- (Add instructions here when the editor gives them in PR comments or by editing rows.)

## Open leads (check every run, close when resolved)

| Lead | Since | Check |
|---|---|---|
| Gezine's claimed PS5 game dump on firmware 14.22: unproven as of 18 Nov; any news after GTA VI's 19 Nov launch? | 2026-11-24 | news only |
| ns2jb being ported to the Switch 2 browser engine; any Nintendo system update against it | 2026-11-24 | "ns2jb browser", "Switch 2 firmware update exploit" |
| Switch 2: kaiHEN unverified; anything past firmware 23.5.0? | 2026-11-26 | gbatemp (blocked in the sandbox, reachable from Actions) |
| LG: root method on webOS 10.2.1; status of the Gamers Nexus bugs; Texas withdrawal report (Bloomberg Law) | 2026-11-26 | webosbrew.org/rooting |
| Robot vacuums: Picea's plans for the Roomba app and cloud; the withheld DJI Romo flaw | 2026-11-26 | |
| BYD: does the ADB-removal OTA ship beyond the Shark 6? DiLink 5 / DiLink 100 root? | 2026-11-26 | |
| sapphire-bt/bosch_headunit_root (Nissan/Bosch head unit) no longer reachable | 2026-11-24 | search for a new home |
| Volkswagen API closure: EU Data Act complaint or petition outcome; does evcc get access? | 2026-11-24 | "evcc Volkswagen Data Act", heise |
| LG's formal response to the Gamers Nexus findings; any regulator action | 2026-11-24 | "LG Gamers Nexus response", "LG TV FTC" |
| A GitHub community index of about 260 music-gear firmware projects (Dubspot, 11 Oct 2026). Find its URL; it is the best source of repo links for the music section. | 2026-11-24 | "music gear firmware index github awesome" |
| Public repos for Octabam, Modwerk, MPC2000 Mods, cdj3k-mods and Blackbox Mod were not found | 2026-11-24 | search each name with "github" |
| Elektron follow-up policy or legal action; Akai MPC Sample Key launch | 2026-11-24 | cdm.link, synthtopia |
| MacNativeGames (Switch games natively on Apple silicon): Nintendo takedown risk, iPhone/iPad Switch 2 builds, new ports | 2026-12-26 | repo releases, "MacNativeGames" |
| Nintendo forced GitHub to block Picofly modchip firmware (heise, Dec 2026): mirrors or successor repos? | 2026-12-26 | "picofly github mirror", gbatemp |
| HDCP 2.x master keys from 303 monitor models (mlq.ai, Dec 2026): any owner-applicable repo, or news only? Never link leaked keys | 2026-12-26 | "HDCP master keys github" |
| Laser-printer cracking scene as the origin of DRM (printserver.ink): any maintained repo behind it, or column fodder only | 2026-12-26 | "printer firmware DRM github" |

## Deep-dive rotation

| Device | Profile | Depth | Last deep dive |
|---|---|---|---|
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

Cross-cutting methods that sit under many devices and rarely make news on their own. One of the two weekly deep dives goes to the stalest technique every other week.

| Technique | Profile | Last deep dive |
|---|---|---|
| CAN bus (vehicles) | profiles/can-bus-vehicles.md | 2026-11-26 |
| CAN bus (beyond cars) | profiles/can-bus-beyond-cars.md | 2026-11-26 |
| Hardware access (debug ports, flash dumping, glitching) | profiles/technique-hardware-access.md | 2026-11-26 |
| Protocols (BLE/radio, USB, cloud-API interception) | profiles/technique-protocols.md | 2026-11-26 |

Why this exists: on 2026-11-26 the editor noticed the directory had almost nothing on CAN bus. Device-by-device research had missed a whole layer.

## Search notes
- For each device also search "<device> mod", "<device> QOL", "free <device> mod"; some mods live on the author's own site, not GitHub or forums (SampQOL OS, 2026-11).

Queries and sources that produced good results:
- "PS5 jailbreak" + month; notebookcheck, tweaktown, gbatemp for console news
- "custom firmware" + synthanatomy, gearnews, synthtopia for music gear
- heise and electrive for German/EU car-data stories
- Home Assistant community forum for owner-built integrations
- "Claude Code reverse engineer", "Codex reverse engineered" for AI-assisted work

- For a device deep dive, community catalogues beat the press: awesome-* lists on GitHub, fan-run firmware hubs, `gh search repos`, repo forks. New catalogue found 26 Dec: SubmitGame/awesome-decomp-games (auto-refreshed rated list of decomps, recomps, ports; 3.4k stars) — good seed source for the consoles section.
- The editor's own link queue (vsa.txt, #teardown tags) is a usable weekly source: it surfaced MacNativeGames (8.8k stars) before any news sweep did.
- The editor knows the FM-1 scene well; the first FM-1 listing set (3 rows) was judged far too thin. Depth over breadth for music gear.

Low value:
- Content farms and AI-rewrite sites (for example tech-insider.org, pasqualepillitteri.it, pro-gamer.gg). Use them only to discover a story, then cite the original outlet.

## Not included, on purpose

- Leaked key files, ROM dumps, pirated game stores (Overdrive storefront clones). News about them is fine.
- Generic "AI diagnosed my washing machine" stories with no reverse engineering.

## Category ideas under consideration

- Consoles now has 14 live listings across two subcategories; consider splitting "PlayStation 5" into "Exploits" and "Homebrew & Linux" when it passes 15.
- Possible new category "Phones & wearables" if stories appear (none yet).

## Run log (newest first; keep the last 8 runs, summarise older)

### 2026-12-26: Editor's link-queue pass (no AI pass)
- Added 1 row: MacNativeGames (consoles/Switch 2; 2,058 of 3,399 commits Claude co-authored). CHECKED bumped to 26 December 2026.
- Not added by the repo-only rule: SubmitGame/awesome-decomp-games (curated list, kept as a catalogue source), HDCP master-key leak, Picofly GitHub block, printserver.ink DRM history — all left as leads.
- No weekly column: not a full weekly run.

### 2026-11-27: Repo-only rule (editor): 827 -> 330 listings
- Editor: "only maintained github repos that one can apply on their device; no novelty blog posts."
- 629 maintained repos (commit or release within 12 months) reviewed against their READMEs by 4 reviewers (rubric in research/applicability.jsonl kinds); 466 judged applicable. Overrides: PS5 exploit tools out (news-level rule), Honda ic1101 and PenumbraOS pinitd out (leaked keys), CivSwitch out (PoC), four repos whose READMEs say unmaintained/superseded out; insulin-dosing apps out (medical rule).
- scripts/prune.mjs keeps rows with at least one qualifying repo, points the title at the repo and drops the rest into research/pruned-rows.json with reasons. Full pre-prune index: research/full-index-2026-11-27.js. The workflow runs prune after repo-health every week.
- Page: about text and tagline rewritten, weekly column removed from the page (goes into the PR report), PS5 banner and Deere/PS5 quick links replaced. Test asserts every title links to GitHub.
- COVERAGE.md and RESEARCH-PLAN.md predate the rule; gaps now mean "no applicable maintained repo" for a brand.

### 2026-11-27: Gap fill from the HN sweep (two waves, 9 researchers)
- New categories: E-readers & Tablets (33), Printers (29), Cameras & Audio (35), Farm & Commercial (27); Tools widened to "Tools, techniques & policy" (+35: Chips & silicon, Calculators & test gear, Right-to-repair policy).
- Existing categories: PCs +36 (NAS, laptops/firmware, open firmware, GPUs, peripherals), phones/consoles +57 (iPhone & iOS, smart glasses, Valve, Nintendo/PlayStation classics, Xbox, retro handhelds), cars/orphans/bikes/medical +37, appliances/home/TVs +44. 469 -> 795 rows, 747 repos.
- Moves: HP ink rows -> printers; Deere, AgIsoStack, CSC laundry -> farmcomm; LibrePods -> camaudio; Massachusetts -> cars/Data access fights; Xbox One glitch -> consoles/Xbox. merge.js now supports backfill/moves.json and drops older exact duplicates (fixed doubled VIDAA rows).
- Blind recall test, all four cells: 6 of 8 known misses found (75%, target 80%). Both misses were GitHub-only repos (Pro-800 SysEx docs; vidaa-tv-spyware, days old). Web search does not reach fresh or doc-only repos: the weekly run must use `gh search repos/code` (works in the Action, blocked in the build sandbox). The test also found 100 items; 32 new rows merged (Akai 9, Behringer 4, Hisense 4, Android TV 15), 14 AI-tagged (the AI-agent TV debloat wave). Search cap: 200 WebSearch calls per turn shared by all agents; plan waves accordingly.
- Open: QNAP/TerraMaster, Kubota/CNH/AGCO, GoPro/Insta360, PocketBook, DVRPwned link, Calif jailbreak AI evidence (heise), Vino AI evidence (LKML), SFC v. Vizio outcome.

### 2026-11-27: Hacker News sweep (gap discovery, nothing added yet)
- 4 parallel sweeps, ~460 logged queries, HN stories since Jan 2025: 1,075 unique retail-hardware stories; 110 in index, 297 brand-only, 668 new. Report: research/hn/HN-SWEEP.md.
- Missing categories, by points: e-readers (53 stories, 13.4k), commercial equipment (bowling, card terminals, shelf labels), farm equipment, chips, 2D printers, audio (iPod, MiniDisc, Sonos, Bose), right-to-repair policy, cameras, toys, drones, calculators, test equipment.
- Biggest gaps inside existing categories: PCs (Synology, Framework, Nvidia, Logitech, Synaptics DisplayLink), phones (iPhone, Pixel battery updates, Samsung bloat), consoles (Valve, Wii, Game Boy), cars (Renault, Subaru, Jeep 4xe), orphans (Bose SoundTouch), appliances (Samsung fridges, Coway).
- Next: decide new categories, then fill per RESEARCH-PLAN step 2, using the HN rows as seeds.

### 2026-11-26: Hisense/VIDAA and CleanYourTV (editor tip)
- Editor sent gwerneckp/vidaa-tv-spyware (21–23 Nov). TVs had no Hisense coverage at all. New subcategories "Hisense & VIDAA" (6 rows) and "Android & Google TV" (1 row): spyware analysis, alvidaa (root paths for 2024+ VIDAA, home screen), ACR lawsuits, sideloading, older holes (WebDriver port 4444), Home Assistant control.
- Big miss: CleanYourTV (Gathin23/cleanyourtv, from 17 Oct, ~59k stars, 1,264/7,293 commits AI co-authored). Probably the most-starred AI-assisted hardware project of the autumn. Should have been caught by the weekly sweep.
- Lesson: sweep must include GitHub trending/"stars in the last 30 days" for topics (android-tv, smart-tv, debloat, firmware, reverse-engineering), not only news searches. Add to SKILL step 3.
- Not linked: the VIDAA companion-app client certificate some integrations use; described pairing only.

### 2026-11-26: SampQOL OS (editor tip)
- Missed by the Akai pass: SampQOL OS (beatops.io/sampqol, snarebes/SampQOL-OS), MPC Sample mod running from SD autorun on firmware 1.3.0. Closed source, free, beta 0.4.2; 4/41 commits Claude co-authored, docs only, no AI tag. Amended the "signed firmware" row: code still runs beside the signed firmware.
- Why missed: searched GitHub and forums for "root/firmware/hack", not "mod" plus device name; the project lives on a producer's own site. Search notes: also query "<device> mod", "<device> QOL", "free <device> mod".
- Watch: SampQOL releases and whether Akai's next Sample firmware closes the autorun route.

### 2026-11-26: Behringer backfill
- Editor asked "no Behringer?": only KICK was listed. New Behringer subcategory, 7 rows, 14 new repos: OpenX32 (Linux firmware for the X32, active), Maillot's X32/Wing protocol work and libraries, IGNITE and AQ64L opened (Oct–Nov 2026), Pro-800 / GliGli p600fw and SysEx docs, synth editors (Neutron editor gone, TD-3, KnobKraft), BCD2000 and DEQ2496.
- Not verified, left out: pmaillot/wing, jskeet/DigiMixer, libwing's repo. Pro-800 source release claimed on a forum but not in MusicTribeOpenSource (only 0700-AAM, 0716-AAF): open lead.
- Lesson: brand coverage was checked by subcategory, not by brand. Next run: list the top 20 brands in music gear and count rows per brand.

### 2026-11-26: Akai backfill, empty-link fix
- Editor found the Akai subcategory thin (6 rows, 3 without code). Added 9 rows, 16 verified repos: HAKAI payloads (new, 9 and 12 Nov), TheKikGen MPC-LiveXplore, signed-firmware wall (MPC 3.7, Gen2, MPC Sample), MPC Studio Mk2 SysEx, MPK/MPD editors, APC drivers, Zynthian drivers, S-series disk tools, MPC Sample kit converter.
- Left out: IamForce / Force-on-MPC (paid-feature unlock). redhate/cfw is gone; HAKAI is its successor.
- Open lead: any Gen2 or MPC Sample root that does not need Akai's signing key; MPK mini plus Zynthian driver.
- Page: home and category pages no longer link to subcategories that are empty under the current Show filter; a jump to a filtered-out subcategory explains why.

### 2026-11-26: repo health labels
- New `scripts/repo-health.mjs`, shown on the page after each repo link, run by the workflow after Claude.
- First run (git half only, GitHub API blocked in the build sandbox): 424 repos; 288 active, 66 maintained, 26 quiet, 43 stalled, 1 unreachable (the GitLab repo; sandbox only). Flags: 33 single-author, 6 burst-then-stop, 122 no-release.
- `finished`, `moved`, `archived`, active forks, outside PRs and no-licence need the API half; they appear from the first Action run. Expect some `stalled`/`quiet` repos to become `finished` then.
- Follow-up lead: burst-then-stop repos (AL-255/FM-1-RE, HoerTech-gGmbH/openMHA, Louisvdw/dbus-serialbattery, nightscout/nightscout-connect, Snapmaker/u1-fluidd, tanguymossion/saic_ismart): check whether the work moved elsewhere.

### 2026-11-26: gap-filling round (11 sub-agents, two waves after a usage-limit stop)
- 235 -> 439 rows, 424 verified repos, 20 profiles. New categories: phones, medical, tools. New areas: Tesla, 3D printers, DJ gear, cameras, networking, hardware and protocol techniques; rewrites of orphans and other music gear.
- Removed: duplicate Pebble row (phones), startupfortune Jibo row, unfindable 'Open Wemo'. Left out by rule: bambu-mcp (extracted certificate), K1 firmware dumps, FSD-unlock repos, MiBypassTool, WHOOP replacement apps, AT&T gateway bypass repos.
- COVERAGE.md rewritten from the results; see it for the next gaps.

### 2026-11-26: CAN bus deep dive (2 sub-agents)
- 191 -> 235 rows; new subcategories: cars > CAN bus & diagnostics, bikes > Motor & battery buses, appliances > Batteries & energy. 217 verified repos in total.
- Left out by rule: Bafang speed-limit tools, key-programming/immobiliser/odometer/emissions tools, SecOC key-recovery docs.
- Open: Bosch parts-pairing story (none found, editor to clarify); Tindell/Canis primary write-up on 2025-26 CAN-injection thefts; Bolt/E-GMP/Lightning battery projects; Colorado enforcement; endless-sphere threads (blocked in sandbox).

### 2026-11-26: full backfill (manual, 8 parallel sub-agents)
- 99 -> 191 rows, 174 verified repos, 7 profiles. Switch 2 3->23, Elektron 5->20, BYD 5->14 (found BYD's May 2026 DMCA notice against BYD-re), LG 4->14, appliances 6->23, vacuums 4->20, PS5 11->16 (news level), 41 standalone rows rechecked.
- AI tags now need commit evidence or the author's own statement: removed from DJI Romo, HP printer, Akai, PS5 bounty and Linux; added where co-author lines show it.
- Corrections: Jeep passed smog; TeslaMate story is 2022; Shark flaw was patched Jul 2026; Kaspersky modem not EV-specific.
- OunceCake (game-file dumper) link removed; chronomaly-webos root exploit left out.

### 2026-11-26: FM-1 deep dive (manual test)
- Replaced 3 FM-1 rows with 20; created profiles/m-vave-fm-1.md. Removed the unsupported `ai` tag from Felucca (0 Claude co-author lines in 98 commits).

### 2026-11-24: initial build
- 82 listings, 47 verified repos, 9 categories. Built by hand in a chat session, not by the workflow.
